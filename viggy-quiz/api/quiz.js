// Scoreboard for "How well do you know Viggy?".
// POST /api/quiz  { action: "save", name, answers }      -> { ok, score, total }
//                 { action: "results", passcode }         -> { rows }
// Scores are stored as one small JSON file per attempt in the project's Vercel Blob store.
import { put, list, del } from "@vercel/blob";

const CORRECT = [1, 2, 1, 2, 1, 2, 3, 1, 2, 1]; // must match quiz-data.js
const PASSCODE = "beatles46";

function cleanName(s) {
  return String(s || "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 40);
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ message: "POST only" });
  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});

  if (body.action === "start") return res.status(200).json({ ok: true });

  if (body.action === "save") {
    const name = cleanName(body.name);
    const answers = Array.isArray(body.answers) ? body.answers.slice(0, CORRECT.length).map((a) => (Number.isInteger(a) ? a : -1)) : [];
    if (!name || answers.length !== CORRECT.length) return res.status(400).json({ message: "bad request" });
    const score = answers.reduce((n, a, i) => n + (a === CORRECT[i] ? 1 : 0), 0);
    const at = new Date().toISOString();
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 24) || "player";
    await put(`scores/${at.replace(/[:.]/g, "-")}-${slug}.json`, JSON.stringify({ name, answers, score, total: CORRECT.length, at }), {
      access: "public", contentType: "application/json", addRandomSuffix: true,
    });
    return res.status(200).json({ ok: true, score, total: CORRECT.length });
  }

  if (body.action === "results") {
    if (String(body.passcode || "").trim().toLowerCase() !== PASSCODE) return res.status(401).json({ message: "wrong passcode" });
    const blobs = [];
    let cursor;
    do {
      const page = await list({ prefix: "scores/", cursor, limit: 1000 });
      blobs.push(...page.blobs);
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    const rows = (await Promise.all(blobs.map((b) =>
      fetch(b.url, { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).catch(() => null)
    ))).filter(Boolean);
    rows.sort((a, b) => b.score - a.score || a.at.localeCompare(b.at));
    return res.status(200).json({ rows, correct: CORRECT });
  }

  // Remove one attempt (e.g. a test run). Needs the scoreboard passcode and the attempt's exact name + time.
  if (body.action === "remove") {
    if (String(body.passcode || "").trim().toLowerCase() !== PASSCODE) return res.status(401).json({ message: "wrong passcode" });
    const page = await list({ prefix: "scores/", limit: 1000 });
    let removed = 0;
    for (const b of page.blobs) {
      const row = await fetch(b.url, { cache: "no-store" }).then((r) => r.json()).catch(() => null);
      if (row && row.name === body.name && row.at === body.at) { await del(b.url); removed++; }
    }
    return res.status(200).json({ removed });
  }

  return res.status(400).json({ message: "unknown action" });
}

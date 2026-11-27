// Shared by index.html (the quiz) and results.html (the scoreboard).
// Every fact and quoted line is taken verbatim from The Beatles WhatsApp chat.

// Sends one scoreboard action to /api/quiz. Never throws; resolves to null on
// any failure so a tracking problem can never interrupt the quiz.
function trackCall(action, args) {
  return fetch("/api/quiz", {
    method: "POST",
    keepalive: true,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(Object.assign({ action: action }, args))
  }).then(function (r) {
    return r.ok ? r.json().catch(function () { return null; }) : null;
  }).catch(function () { return null; });
}

const QUIZ = [
  {
    id: 1, bg: "img/p9967.jpg", reveal: "img/p5694.jpg",
    question: "When this chat began in January 2014, which city was Viggy messaging from?",
    options: ["Singapore", "Shanghai", "New York", "London"],
    correctIndex: 1,
    proof: "He joined as “Vighanesh Shanghai”, and stayed that way until he moved to New York in January 2017."
  },
  {
    id: 2, bg: "img/p13048.jpg", reveal: "img/p14177.jpg",
    question: "On 5 April 2015 Viggy sent Chacha a Steve Jobs article, and one minute later renamed the group. To what?",
    options: ["The incredibles!!", "Aggregating Marginal Gain", "The Beatles!", "Feeling is the secret"],
    correctIndex: 2,
    proof: "“The Beatles!”, and it stuck. Trick question: Viggy gave the group all four of these names at some point."
  },
  {
    id: 3, bg: "img/p5729.jpg", reveal: "img/p12206.jpg",
    question: "How did Viggy spend his birthday in December 2015?",
    options: ["On a beach in Bali", "In silence, on a 10-day Vipassana course", "At the Harbin ice festival", "At a work dinner in Shanghai"],
    correctIndex: 1,
    proof: "His first Vipassana. He called it “the most profound, the happiest and most important ten days of my life”."
  },
  {
    id: 4, bg: "img/p5697.jpg", reveal: "img/v_harbin.jpg",
    question: "At the Harbin ice festival in January 2016, at minus 20°, what did Viggy proudly send us a video of?",
    options: ["Ice swimming", "Building an igloo", "His dance performance", "Playing ice hockey"],
    correctIndex: 2,
    proof: "“My dance performance in -20 today”. Andy's review: “My God that's happy feet”."
  },
  {
    id: 5, bg: "img/p11188.jpg", reveal: "img/p16454.jpg",
    question: "Good news, bad news or no news, which two words would you bet on in a Viggy reply?",
    options: ["“Jai ho”", "“Allah maalik”", "“Chill maar”", "“Cheers mate”"],
    correctIndex: 1,
    proof: "“Grace - Allah maalik” is practically his signature. In June 2026 he said that if he had to sum up his life in one word, “it would be - Grace”."
  },
  {
    id: 6, bg: "img/p11785.jpg", reveal: "img/p9767.jpg",
    question: "Which friend quietly helped bring Viggy and Sneha together in 2017?",
    options: ["Paras (Chacha)", "Mayank", "Anand (Andy)", "Nobody, they met on an app"],
    correctIndex: 2,
    proof: "Viggy found out later: “andy played his role in a very subtle way”."
  },
  {
    id: 7, bg: "img/p9794.jpg", reveal: "img/p9880.jpg",
    question: "Where did Viggy and Sneha go on honeymoon, only to bump into Andy on the same trek?",
    options: ["The Maldives", "Bali", "Switzerland", "Bhutan"],
    correctIndex: 3,
    proof: "Bhutan, on the Tiger's Nest trail. Viggy, years later: “Kamina honeymoon pe bhi pahunch gaya!”"
  },
  {
    id: 8, bg: "img/p14392.jpg", reveal: "img/p12423.jpg",
    question: "When was Viggy's daughter Suveera born?",
    options: ["Diwali 2021", "Christmas Day 2021", "New Year's Day 2022", "On Viggy's own birthday"],
    correctIndex: 1,
    proof: "“Baby Suveera is here 😇”. Andy, instantly: “Wow...so it was santa dat”."
  },
  {
    id: 9, bg: "img/p13995.jpg", reveal: "img/p9966.jpg",
    question: "What does Viggy call Mayank, year after year?",
    options: ["Boss", "Maalik", "Prabhu", "Chacha"],
    correctIndex: 2,
    proof: "“Happy birthday prabhu - Have a good one!”, and the bhakta has been at it ever since."
  },
  {
    id: 10, bg: "img/p15136.jpg", reveal: "img/p16428.jpg",
    question: "In February 2026 Viggy secretly flew in to surprise Andy. What was the occasion?",
    options: ["Andy's 45th birthday", "Andy's singing performance", "A Manori sunrise trek", "Andy's new home"],
    correctIndex: 1,
    proof: "Andy sang in public again, and Viggy was in the crowd: “I felt like a true fan cheering from the crowd”."
  }
];

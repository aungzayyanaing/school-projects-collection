// 🧠 Quiz App — JavaScript (Node.js)
// Run:  node quiz.js          (interactive)
//       node quiz.js --demo   (auto-answers, shows scoring)
const readline = require("readline");

const QUESTIONS = [
  { q: "What is 15 + 27?", options: ["32", "42", "52"], answer: 1 },
  { q: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter"], answer: 1 },
  { q: "What is the capital of Myanmar?", options: ["Yangon", "Mandalay", "Naypyidaw"], answer: 2 },
  { q: "Which language runs in the browser?", options: ["Python", "JavaScript", "C++"], answer: 1 },
  { q: "How many days are in a leap year?", options: ["365", "366", "364"], answer: 1 },
];

function grade(score, total) {
  const pct = (score / total) * 100;
  if (pct === 100) return "🏆 Perfect!";
  if (pct >= 60) return "🎉 Well done!";
  return "📚 Keep practicing!";
}

async function main() {
  const args = process.argv.slice(2);
    if (args.length > 1 || (args.length === 1 && args[0] !== "--demo")) {
      console.error("Usage: node quiz.js [--demo]");
        process.exitCode = 1;
      return;
    }
    const demo = process.argv.includes("--demo");
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  // If input closes (EOF) while waiting, resolve with null instead of
  // leaving the promise pending and exiting without the final score.
  const ask = (text) =>
    new Promise((resolve) => {
      const onClose = () => resolve(null);
      rl.once("close", onClose);
      rl.question(text, (answer) => {
        rl.removeListener("close", onClose);
        resolve(answer);
      });
    });
  let score = 0;

  console.log("🧠 Quiz App — answer with 1, 2 or 3\n");
  for (const [i, item] of QUESTIONS.entries()) {
    console.log(`Q${i + 1}. ${item.q}`);
    item.options.forEach((opt, j) => console.log(`   ${j + 1}) ${opt}`));
    const raw = demo ? String(item.answer + 1) : await ask("Your answer: ");
    if (raw === null) {
      console.log("\nInput closed — quiz ended early.");
      break;
    }
    if (raw.trim() === String(item.answer + 1)) {
      console.log("   ✅ Correct!\n");
      score++;
    } else {
      console.log(`   ❌ Wrong. Answer: ${item.options[item.answer]}\n`);
    }
  }
  rl.close();
  console.log(`Score: ${score}/${QUESTIONS.length} — ${grade(score, QUESTIONS.length)}`);
}

main();

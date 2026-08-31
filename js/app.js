// SpellingBeast — minimal logic (练手用)
const WORDS = ["apple", "banana", "orange", "elephant", "computer", "mountain", "kitten", "window"];

const els = {
  prompt: document.getElementById("prompt"),
  speak: document.getElementById("speak"),
  answer: document.getElementById("answer"),
  check: document.getElementById("check"),
  next: document.getElementById("next"),
  result: document.getElementById("result"),
  score: document.getElementById("score"),
  streak: document.getElementById("streak"),
};

let current = "";
let score = 0;
let streak = 0;

function speakWord() {
  if (!current || !("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
    els.result.textContent = "🔇 Speech is not supported in this browser.";
    els.result.className = "wrong";
    return;
  }

  const synth = window.speechSynthesis;
  synth.cancel();
  synth.resume();

  const utterance = new SpeechSynthesisUtterance(current);
  utterance.lang = "en-US";
  utterance.rate = 0.85;
  utterance.onstart = () => {
    els.result.textContent = "🔊 Playing pronunciation...";
    els.result.className = "correct";
  };
  utterance.onend = () => {
    els.result.textContent = "✅ Pronunciation played.";
  };
  utterance.onerror = () => {
    els.result.textContent = "🔇 Could not play audio. Check your device volume and browser permissions.";
    els.result.className = "wrong";
  };

  // Calling getVoices() helps browsers initialize their speech engine.
  synth.getVoices();
  synth.speak(utterance);
}

function newWord() {
  current = WORDS[Math.floor(Math.random() * WORDS.length)];
  els.prompt.textContent = `Spell: "${current[0].toUpperCase()}•••••" (${current.length} letters)`;
  els.answer.value = "";
  els.result.textContent = "";
  els.result.className = "";
  els.answer.focus();
}

function check() {
  const guess = els.answer.value.trim().toLowerCase();
  if (!guess) return;
  if (guess === current) {
    score++;
    streak++;
    els.result.textContent = "✅ Correct!";
    els.result.className = "correct";
  } else {
    streak = 0;
    els.result.textContent = `❌ Wrong — it was "${current}".`;
    els.result.className = "wrong";
  }
  els.score.textContent = score;
  els.streak.textContent = streak;
}

els.next.addEventListener("click", newWord);
els.speak.addEventListener("click", speakWord);
els.check.addEventListener("click", check);
els.answer.addEventListener("keydown", (e) => {
  if (e.key === "Enter") check();
});

newWord();

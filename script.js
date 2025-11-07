const sampleText = "The quick red laser beam cuts through the darkness with blazing speed.";
const display = document.getElementById("text-display");
const input = document.getElementById("text-input");
const timerEl = document.getElementById("timer");
const wpmEl = document.getElementById("wpm");
const errorsEl = document.getElementById("errors");
const progressBar = document.getElementById("progress");
const sound = document.getElementById("laser-sound");

let time = 60;
let timer;
let charIndex = 0;
let errors = 0;
let started = false;

display.textContent = sampleText;

input.addEventListener("input", () => {
  if (!started) {
    timer = setInterval(updateTimer, 1000);
    started = true;
  }

  const typed = input.value;
  const correct = sampleText.substring(0, typed.length);

  if (typed !== correct) {
    errors++;
    errorsEl.textContent = errors;
  }

  charIndex = typed.length;

  // Update progress bar
  const progress = (charIndex / sampleText.length) * 100;
  progressBar.style.width = `${progress}%`;

  // Play sound at end
  if (typed === sampleText) {
    clearInterval(timer);
    sound.play();
    input.disabled = true;
    calculateWPM();
  }
});

function updateTimer() {
  time--;
  timerEl.textContent = time;
  if (time === 0) {
    clearInterval(timer);
    input.disabled = true;
    sound.play();
    calculateWPM();
  }
}

function calculateWPM() {
  const words = input.value.trim().split(" ").length;
  const timeSpent = 60 - time;
  const wpm = timeSpent > 0 ? Math.round((words / timeSpent) * 60) : 0;
  wpmEl.textContent = wpm;
}

function restartTest() {
  clearInterval(timer);
  time = 60;
  charIndex = 0;
  errors = 0;
  started = false;
  input.disabled = false;
  input.value = "";
  progressBar.style.width = "0%";
  timerEl.textContent = "60";
  wpmEl.textContent = "0";
  errorsEl.textContent = "0";
}

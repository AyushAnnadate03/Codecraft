// robust stopwatch script.js

let startTime = 0;
let elapsedTime = 0;
let interval = null;
let running = false;

const display = document.getElementById("display");
const laps = document.getElementById("laps");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");

function formatTime(ms) {
  let milliseconds = ms % 1000;
  let seconds = Math.floor(ms / 1000) % 60;
  let minutes = Math.floor(ms / 60000) % 60;
  let hours = Math.floor(ms / 3600000);

  return (
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0") + "." +
    String(milliseconds).padStart(3, "0")
  );
}

function updateButtons() {
  startBtn.disabled = running;        // disable Start while running
  pauseBtn.disabled = !running;       // enable Pause only when running
  lapBtn.disabled = !running && elapsedTime === 0; // lap only if running or elapsed > 0
}

// Start / Resume
startBtn.addEventListener("click", () => {
  if (running) return; // safety guard: do nothing if already running
  startTime = Date.now() - elapsedTime;
  interval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    display.textContent = formatTime(elapsedTime);
  }, 10);
  running = true;
  startBtn.textContent = "Start";
  updateButtons();
});

// Pause
pauseBtn.addEventListener("click", () => {
  if (!running) return; // nothing to pause
  clearInterval(interval);
  interval = null;
  running = false;
  // keep elapsedTime as-is (so resume picks up correctly)
  updateButtons();
});

// Reset
resetBtn.addEventListener("click", () => {
  if (interval) {
    clearInterval(interval);
    interval = null;
  }
  running = false;
  elapsedTime = 0;
  startTime = 0;
  display.textContent = "00:00:00.000";
  laps.innerHTML = "";
  startBtn.textContent = "Start";
  updateButtons();
});

// Lap
lapBtn.addEventListener("click", () => {
  // allow recording a lap even after pausing (if you want that behavior)
  if (elapsedTime === 0) return;
  const li = document.createElement("li");
  li.textContent = `Lap ${laps.children.length + 1}: ${formatTime(elapsedTime)}`;
  laps.prepend(li); // newest on top
});

updateButtons(); // initial state

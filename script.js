let startTime, updatedTime, difference = 0, tInterval;
let running = false, lapCounter = 0, lastLapTime = 0;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const lapsTable = document.getElementById("laps");

function startTimer() {
  if (!running) {
    startTime = new Date().getTime() - difference;
    tInterval = setInterval(updateTime, 10);
    running = true;
  }
}

function pauseTimer() {
  if (running) {
    clearInterval(tInterval);
    difference = new Date().getTime() - startTime;
    running = false;
  }
}

function resetTimer() {
  clearInterval(tInterval);
  running = false;
  difference = 0;
  lastLapTime = 0;
  lapCounter = 0;
  display.innerHTML = "00:00.00";
  lapsTable.innerHTML = "";
}

function updateTime() {
  updatedTime = new Date().getTime() - startTime;
  display.innerHTML = formatTime(updatedTime);
}

function formatTime(ms) {
  let minutes = Math.floor(ms / 60000);
  let seconds = Math.floor((ms % 60000) / 1000);
  let milliseconds = Math.floor((ms % 1000) / 10);

  return (
    (minutes < 10 ? "0" : "") + minutes + ":" +
    (seconds < 10 ? "0" : "") + seconds + "." +
    (milliseconds < 10 ? "0" : "") + milliseconds
  );
}

function lapTime() {
  if (!running) return;

  lapCounter++;
  let currentLapTotal = new Date().getTime() - startTime;
  let lapDuration = currentLapTotal - lastLapTime;
  lastLapTime = currentLapTotal;

  let row = document.createElement("tr");
  row.innerHTML = `
    <td>${lapCounter}</td>
    <td>${formatTime(currentLapTotal)}</td>
    <td>+${formatTime(lapDuration)}</td>
  `;
  lapsTable.appendChild(row);
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);
lapBtn.addEventListener("click", lapTime);

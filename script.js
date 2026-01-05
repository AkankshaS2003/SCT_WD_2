let timer = null;
let startTime = 0;
let elapsedTime = 0;
let running = false;
let lapCount = 0;

function startStopwatch() {
  if (!running) {
    running = true;
    startTime = Date.now() - elapsedTime;

    timer = setInterval(() => {
      elapsedTime = Date.now() - startTime;
      displayTime(elapsedTime);
    }, 10);
  }
}

function pauseStopwatch() {
  if (running) {
    running = false;
    clearInterval(timer);
  }
}

function resetStopwatch() {
  running = false;
  clearInterval(timer);
  elapsedTime = 0;
  lapCount = 0;

  document.getElementById("display").innerText = "00:00:00";
  document.getElementById("laps").innerHTML = "";
}

function lapTime() {
  if (!running) {
    alert("Start the stopwatch first!");
    return;
  }

  lapCount++;
  const lapItem = document.createElement("li");
  lapItem.textContent = `Lap ${lapCount}: ${formatTime(elapsedTime)}`;
  document.getElementById("laps").appendChild(lapItem);
}

function displayTime(time) {
  document.getElementById("display").innerText = formatTime(time);
}

function formatTime(ms) {
  let minutes = Math.floor(ms / 60000);
  let seconds = Math.floor((ms % 60000) / 1000);
  let milliseconds = Math.floor((ms % 1000) / 10);

  return (
    pad(minutes) + ":" +
    pad(seconds) + ":" +
    pad(milliseconds)
  );
}

function pad(num) {
  return num < 10 ? "0" + num : num;
}

let timer = null;
let milliseconds = 0;
let lapCount = 0;
let running = false;


function updateDisplay() {
    let totalSeconds = Math.floor(milliseconds / 100);
    let mins = Math.floor(totalSeconds / 60);
    let secs = totalSeconds % 60;
    let cs = milliseconds % 100;

    document.getElementById('display').textContent =
        pad(mins) + ':' + pad(secs) + ':' + pad(cs);
}

function pad(num) {
    return num.toString().padStart(2, '0');
}

function startTimer() {
    if (running) return;
    running = true;
    timer = setInterval(function () {
        milliseconds++;
        updateDisplay();
    }, 10);
}

function pauseTimer() {
    if (!running) return;
    running = false;
    clearInterval(timer);
}

function resetTimer() {
    pauseTimer();
    milliseconds = 0;
    lapCount = 0;
    updateDisplay();
    document.getElementById('lapList').innerHTML = '';
}

function recordLap() {
    if (!running) return;
    lapCount++;
    let lapTime = document.getElementById('display').textContent;
    let li = document.createElement('li');
    li.innerHTML = '<span class="lap-label">Lap ' + lapCount + '</span><span>' + lapTime + '</span>';
    document.getElementById('lapList').prepend(li);
}

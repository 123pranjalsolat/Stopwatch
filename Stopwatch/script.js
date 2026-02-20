let timer;
let seconds = 0;
let isRunning = false;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function updateDisplay() {
    let hrs = Math.floor(seconds / 3600);
    let mins = Math.floor((seconds % 3600) / 60);
    let secs = seconds % 60;

    display.textContent =
        `${String(hrs).padStart(2, '0')}:` +
        `${String(mins).padStart(2, '0')}:` +
        `${String(secs).padStart(2, '0')}`;
}

document.getElementById("startBtn").onclick = () => {
    if (!isRunning) {
        timer = setInterval(() => {
            seconds++;
            updateDisplay();
        }, 1000);
        isRunning = true;
        display.classList.add("running");
    }
};

document.getElementById("pauseBtn").onclick = () => {
    clearInterval(timer);
    isRunning = false;
    display.classList.remove("running");
};

document.getElementById("resetBtn").onclick = () => {
    clearInterval(timer);
    seconds = 0;
    isRunning = false;
    updateDisplay();
    laps.innerHTML = "";
    display.classList.remove("running");
};

document.getElementById("lapBtn").onclick = () => {
    if (isRunning) {
        const li = document.createElement("li");
        li.textContent = display.textContent;
        laps.appendChild(li);
    }
};

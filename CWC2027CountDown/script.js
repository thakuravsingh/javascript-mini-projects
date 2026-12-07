const targetTime = new Date(2027, 9, 2).getTime();

const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const root = document.getElementById('root');

function updateCountdown() {
    let diff = targetTime - Date.now();

    if (diff <= 0) {
        clearInterval(timer);
        root.innerHTML = `<h2 style="grid-column: 1 / -1; color: #38bdf8;">🏏 The World Cup has begun!</h2>`;
        return;
    }

    const day = Math.floor(diff / (24 * 60 * 60 * 1000));
    diff %= 24 * 60 * 60 * 1000;

    const hour = Math.floor(diff / (60 * 60 * 1000));
    diff %= 60 * 60 * 1000;

    const minute = Math.floor(diff / (60 * 1000));
    diff %= 60 * 1000;

    const second = Math.floor(diff / 1000);

    daysEl.textContent = String(day).padStart(2, '0');
    hoursEl.textContent = String(hour).padStart(2, '0');
    minutesEl.textContent = String(minute).padStart(2, '0');
    secondsEl.textContent = String(second).padStart(2, '0');
}

updateCountdown();
const timer = setInterval(updateCountdown, 1000);
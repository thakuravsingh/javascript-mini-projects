const start = document.getElementById('start');
const stop = document.getElementById('stop');
const reset = document.getElementById('reset');


const hours = document.getElementById('hours');
const minutes = document.getElementById('minutes');
const seconds = document.getElementById('seconds');

let timer = null;
function updateTimer() {
    let hoursVal = parseInt(hours.textContent);
    let minutesVal = parseInt(minutes.textContent);
    let secondsVal = parseInt(seconds.textContent);
    secondsVal++;
    if (secondsVal === 60) {
        secondsVal = 0;
        minutesVal++;
    }
    if (minutesVal === 60) {
        minutesVal = 0;
        hoursVal++;
    }
    hours.textContent = String(hoursVal).padStart(2, '0');
    minutes.textContent = String(minutesVal).padStart(2, '0');
    seconds.textContent = String(secondsVal).padStart(2, '0');
}

start.addEventListener('click', (e) => {
    e.preventDefault();
    if(timer === null){
        timer = setInterval(updateTimer, 1000);
        start.textContent = 'Resume';
        start.style.backgroundColor = 'green';
    }
});

stop.addEventListener('click', (e) => {
    e.preventDefault();
    clearInterval(timer);
    timer = null;
    start.textContent = 'Resume';
    start.style.backgroundColor = 'blue';
});

reset.addEventListener('click', (e) => {
    e.preventDefault();
    clearInterval(timer);
    timer = null;
    hours.textContent = '00';
    minutes.textContent = '00';
    seconds.textContent = '00';
    start.textContent = 'Start';
    start.style.backgroundColor = 'green';
});
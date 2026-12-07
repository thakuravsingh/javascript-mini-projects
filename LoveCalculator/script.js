const form = document.getElementById('form');
const boy = document.getElementById('boy');
const girl = document.getElementById('girl');
const score = document.getElementById('score');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const txt1 = boy.value.trim().length;
    const txt2 = girl.value.trim().length;
    const val = (txt1 * txt2 * txt1 * txt2) % 101;

    score.textContent = `Your Score is : ${val}%`;
});
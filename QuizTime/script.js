const form = document.getElementById('quizForm');
const resultDiv = document.getElementById('result');
const res = document.getElementById('res');
let arr = Array.from({ length: 10 }, () => Array(4).fill(""));
function isCorrect(id) {
    let col = Number(id) % 4;
    let row = Math.floor(Number(id) / 4);
    arr[row].fill("");    
    arr[row][col] = true; 
}
form.addEventListener('click', (e) => {
    if(e.target.tagName === 'INPUT' && e.target.type === 'radio') {
        const id = e.target.id;
        isCorrect(id);
    }
});

form.addEventListener('submit', (e) => {
    e.preventDefault(); 
    let score = 0;
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 4; j++) {
            let id = i * 4 + j;
            if (id == 1 || id == 6 || id == 10 || id == 14 || id == 16 || id == 22 || id == 25 || id == 28 || id == 34 || id == 38) {
                if (arr[i][j] === true) {
                    score++;
                }
            }
        }
    }
    res.textContent = `Your Score is : ${score} / 10`;
    resultDiv.style.display = 'block';
    resultDiv.scrollIntoView({ behavior: 'smooth' });
});
const board = document.getElementById('board');
const stat = document.getElementById('status');
const btn = document.getElementById('resetBtn');
const arr = ["","","","","","","","",""];
let total = 0;
function checkWinner(turn){
    if(arr[0] == turn && arr[1] == turn && arr[2] == turn) return true; 
    if(arr[3] == turn && arr[4] == turn && arr[5] == turn) return true; 
    if(arr[6] == turn && arr[7] == turn && arr[8] == turn) return true; 
    if(arr[0] == turn && arr[3] == turn && arr[6] == turn) return true; 
    if(arr[1] == turn && arr[4] == turn && arr[7] == turn) return true; 
    if(arr[2] == turn && arr[5] == turn && arr[8] == turn) return true; 
    if(arr[0] == turn && arr[4] == turn && arr[8] == turn) return true; 
    if(arr[2] == turn && arr[4] == turn && arr[6] == turn) return true; 
    else return false;
}
let turn = 'X';
let winnerDecided = false;
board.addEventListener(('click'),(e)=>{
    if(winnerDecided || total == 9 || arr[e.target.id]!="") return;
    const box = e.target;
    const index = e.target.id;
    arr[index] = turn;
    box.textContent = turn;
    total++;
    if(checkWinner(turn)) {
        stat.textContent =  `Player ${turn} Won the Game.`;
        winnerDecided = true;
        return;
    }
    if(total == 9){
        stat.textContent = `Game is Draw`;
        return;
    }
    if(turn === "X") {
        turn = "O";
        stat.textContent = `Player ${turn}'s turn`;
    }
    else{
        turn = "X";
        stat.textContent = `Player ${turn}'s turn`;
    }
});
btn.addEventListener(('click'),()=>{
    for(let i = 0; i < 9; i++){
        document.getElementById(i).textContent = "";
        arr[i] = "";
    }
    total = 0;
    turn = "X";
    stat.textContent = `Player ${turn}'s turn`;
    winnerDecided = false;
});
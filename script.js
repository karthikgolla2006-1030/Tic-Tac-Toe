let cells = document.querySelectorAll('.cell');
let status = document.querySelector('#status');
let reset = document.getElementById('reset');
let heading = document.querySelector('h1');
let scoreX = 0;
let scoreO = 0;
let draws = 0;
status.innerText = "Player X's turn";
heading.innerText = " Tic Tac Toe";
let currentPlayer = "X";
let gameOver = false;
let winningCombinations = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
function checkWinner() {
    for(let i=0; i < winningCombinations.length; i++) {
        let [a, b, c] = winningCombinations[i];
        if(cells[a].innerHTML !=="" && cells[a].innerHTML===cells[b].innerHTML && cells[a].innerHTML===cells[c].innerHTML) {
            status.innerHTML = `Player ${cells[a].innerHTML} wins!`;
            if(cells[a].innerText === "X") {
    scoreX++;
    document.getElementById("scoreX").innerText = scoreX;
}
else {
    scoreO++;
    document.getElementById("scoreO").innerText = scoreO;
}
            gameOver = true;
            return;
        }
    }
}
function checkDraw() {
    let isDraw = true;
    for(let i=0;i<cells.length;i++){
        if(cells[i].innerHTML===""){
            isDraw = false;
        }
    }
    if(isDraw){
        status.innerHTML = "Match Drawn";
        draws++;
document.getElementById("draws").innerText = draws;
        gameOver = true;
        return;
    }
}
function resetGame() {
    for(let i=0;i<cells.length;i++){
        cells[i].innerText = "";
cells[i].classList.remove("x", "o");
    }
}
reset.addEventListener("click",function(){
    resetGame();
    currentPlayer = "X";
    gameOver = false;
    status.innerText = "Player X's turn";
})
for(let i = 0; i < cells.length; i++) {
    cells[i].addEventListener("click", function() {
        if(gameOver || cells[i].innerText !== "") {
            return;
        }
        cells[i].innerText = currentPlayer;
cells[i].classList.add(currentPlayer.toLowerCase());
       if(currentPlayer === "X") {
          currentPlayer = "O";
          status.innerText = "Player O's turn";
        }
       else {
           currentPlayer = "X";
           status.innerText = "Player X's turn";
        }
        checkWinner();
        if(!gameOver){
            checkDraw();
        }
    });
}
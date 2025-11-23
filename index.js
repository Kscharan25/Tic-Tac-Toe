// Select everything from HTML
const cells = document.querySelectorAll(".cell");
const resetBtn = document.getElementById("reset-btn");

const currentPlayerText = document.getElementById("current-player");
const xScoreText = document.getElementById("score-x");
const oScoreText = document.getElementById("score-o");
const drawScoreText = document.getElementById("score-draw");

// Game data
let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let running = true;

// Score counters
let xWins = 0;
let oWins = 0;
let draws = 0;

// Winning patterns
const winPatterns = [
    [0, 1, 2], 
    [3, 4, 5], 
    [6, 7, 8], 
    [0, 3, 6], 
    [1, 4, 7], 
    [2, 5, 8], 
    [0, 4, 8], 
    [2, 4, 6]
];

// Initialize game
initGame();

function initGame() {
    cells.forEach(cell => {
        cell.addEventListener("click", cellClicked);
    });

    resetBtn.addEventListener("click", resetGame);

    updateCurrentPlayerText();
}

function cellClicked() {
    const index = this.getAttribute("data-index");

    // if cell is already filled or game is ended
    if (board[index] !== "" || !running) {
        return;
    }

    updateCell(this, index);
    checkWinner();
}

function updateCell(cell, index) {
    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
}

function changePlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateCurrentPlayerText();
}

function updateCurrentPlayerText() {
    currentPlayerText.textContent = currentPlayer;
}

function checkWinner() {
    let won = false;

    for (let i = 0; i < winPatterns.length; i++) {
        const [a, b, c] = winPatterns[i];

        if (board[a] === "" || board[b] === "" || board[c] === "") {
            continue;
        }

        if (board[a] === board[b] && board[b] === board[c]) {
            won = true;
            break;
        }
    }

    if (won) {
        handleWin();
    } else if (!board.includes("")) {
        handleDraw();
    } else {
        changePlayer();
    }
}

function handleWin() {
    if (currentPlayer === "X") {
        xWins++;
        xScoreText.textContent = xWins;
    } else {
        oWins++;
        oScoreText.textContent = oWins;
    }

    running = false;
}

function handleDraw() {
    draws++;
    drawScoreText.textContent = draws;

    running = false;
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    running = true;

    cells.forEach(cell => {
        cell.textContent = "";
    });

    updateCurrentPlayerText();
}

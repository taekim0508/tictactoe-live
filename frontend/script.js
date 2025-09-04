// io() function reaches out to connect to server.js runing socket.io
// basically connects frontend to the backend
// without this communication channel, frontend and backend can't talk in real-time
const socket = io();

// DOM elements
const boardCells = document.querySelectorAll("[data-cell]");
const board = document.querySelector(".display-gameboard");
const WIN_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
const X_CLASS = "x";
const O_CLASS = "o";
let isCircleTurn;

socket.on("connect", () => {
  console.log("Connected to server with socket ID:", socket.id);
});

socket.on("message", (msg) => {
  console.log("server says:", msg);
});

socket.on("renderTurn", (data) => {
  const cell = boardCells[data.index];

  if (!cell.classList.contains(X_CLASS) && !cell.classList.contains(O_CLASS)) {
    markCell(cell, data.player);
    swapTurn();
    setHover();
  } else {
    console.log("Received move for an already marked cell");
  }
});

startGame();

function startGame() {
  isCircleTurn = false;
  enableBoard();
  boardCells.forEach((cell) => {
    cell.addEventListener("click", handleTurn, { once: true });
  });
  setHover();
}

function handleTurn(e) {
  const cell = e.target;
  const cellIndex = [...boardCells].indexOf(cell);
  const currTurn = isCircleTurn ? O_CLASS : X_CLASS;

  // emit move to the server so that it can broadcast to other client
  socket.emit("playerMove", { index: cellIndex, player: currTurn });

  markCell(cell, currTurn);

  if (confirmWin(currTurn)) {
    displayWinner(currTurn);

    // emit game is over
    socket.emit("gameOver", { result: currTurn });
  } else if (confirmDraw()) {
    displayWinner("draw");

    // emit game is tied
    socket.emit("gameOver", { result: "draw" });
  } else {
    swapTurn();
    setHover();
  }
}

socket.on("endGame", (data) => {
  displayWinner(data.result);
});

function markCell(cell, currTurn) {
  cell.classList.add(currTurn);
}

function swapTurn() {
  isCircleTurn = !isCircleTurn;
}

function clearHover() {
  board.classList.remove(X_CLASS);
  board.classList.remove(O_CLASS);
}

function setHover() {
  clearHover();
  board.classList.add(isCircleTurn ? O_CLASS : X_CLASS);
}

function confirmWin(currTurn) {
  for (let i = 0; i < WIN_COMBINATIONS.length; i++) {
    const combination = WIN_COMBINATIONS[i];
    let threeInARow = true;

    for (let j = 0; j < 3; j++) {
      const cellIndex = combination[j];
      const cell = boardCells[cellIndex];

      if (!cell.classList.contains(currTurn)) {
        threeInARow = false;
        break;
      }
    }

    if (threeInARow) {
      return true;
    }
  }
  return false;
  //   return WIN_COMBINATIONS.some((combination) =>
  //     combination.every((index) => boardCells[index].classList.contains(currTurn))
  //   );
}

function confirmDraw() {
  for (let i = 0; i < boardCells.length; i++) {
    const cell = boardCells[i];

    if (
      !cell.classList.contains(X_CLASS) &&
      !cell.classList.contains(O_CLASS)
    ) {
      return false;
    }
  }
  return true;
  //   return [...boardCells].every(
  //     (cell) =>
  //       cell.classList.contains(X_CLASS) || cell.classList.contains(O_CLASS)
  //   );
}

function lightToggle() {
  document.body.classList.toggle("dark-mode");
  const button = document.querySelector(".toggle-button");
  button.classList.toggle("button-dark");
}

function disableBoard() {
  board.style.pointerEvents = "none";
}

function enableBoard() {
  board.style.pointerEvents = "auto";
}

function displayWinner(result) {
  if (result === "draw") {
    console.log("It's a tie!");
  } else {
    console.log(`${result.toUpperCase()} wins!`);
  }
  clearHover();
  disableBoard();
}
/*
TO-DO:
*/

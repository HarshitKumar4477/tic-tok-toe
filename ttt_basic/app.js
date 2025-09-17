let boxes = document.getElementsByClassName("box");
let msg = document.getElementById("msg");
let playBtn = document.getElementById("playBtn");

let turn = "X";
let moves = { X: [], O: [] };   // ✅ use "O", not "0"
let gameOver = false;
let startGame = false;

let winPatterns = [
  [1, 2, 3], [4, 5, 6], [7, 8, 9],  // rows
  [1, 4, 7], [2, 5, 8], [3, 6, 9],  // cols
  [1, 5, 9], [3, 5, 7]              // diagonals
];

// ✅ Box Click
function clickBtn(e) {

  if (!startGame || gameOver) {
    playBtn.classList.add("popOut");
    return;  
   } 
  if (e.innerText !== "") return;       // ignore already filled box

  e.innerText = turn;
  moves[turn].push(parseInt(e.id));

  if (moves[turn].length >= 3 && checkWinner(turn)) {
    msg.innerText = `🎉 Winner is ${turn}`;
    msg.style.color = "lime";
    gameOver = true;
    return;
  }

  // ✅ Check for draw
  if ([...boxes].every(box => box.innerText !== "")) {
    msg.innerText = "😅 It's a Draw!";
    msg.style.color = "orange";
    gameOver = true;
    return;
  }

  // Switch turn
  turn = turn === "X" ? "O" : "X";
  msg.innerText = `Turn: ${turn}`;
  msg.style.color = "#fff";
}

// ✅ Check winner logic
function checkWinner(player) {
  let playerMoves = moves[player];
  return winPatterns.some(pattern =>
    pattern.every(val => playerMoves.includes(val))
  );
}

// ✅ Reset Game
function resetGame() {
  for (const cell of boxes) {
    cell.innerText = "";
  }
  turn = "X";
  moves = { X: [], O: [] };
  msg.innerText = "Please click the Play Button";
  msg.style.color = "#fff";
  gameOver = false;
  startGame = false;
}

// ✅ Start Game
function playGame() {
  resetGame();
  playBtn.classList.remove("popOut");
  startGame = true;
  msg.innerText = `Turn: ${turn}`;
  msg.style.color = "#fff";
}

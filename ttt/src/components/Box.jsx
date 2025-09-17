import { useState } from "react";
import "./Box.css";

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [turn, setTurn] = useState("X");
  const [moves, setMoves] = useState({ X: [], O: [] });
  const [msg, setMsg] = useState("Please click the Play Button");
  const [gameOver, setGameOver] = useState(false);
  const [startGame, setStartGame] = useState(false);
  const [winningPattern, setWinningPattern] = useState([]);
  const [isActive , setActive] = useState(false);
  const winPatterns = [
    [1, 2, 3], [4, 5, 6], [7, 8, 9], // rows
    [1, 4, 7], [2, 5, 8], [3, 6, 9], // cols
    [1, 5, 9], [3, 5, 7],            // diagonals
  ];

  // ✅ Check winner
  const checkWinner = (playerMoves) => {
    for (let pattern of winPatterns) {
      if (pattern.every((val) => playerMoves.includes(val))) {
        setWinningPattern(pattern); // highlight winner
        return true;
      }
    }
    return false;
  };

  // ✅ Handle box click
  const handleClick = (index) => {
    if (!startGame || gameOver || board[index] !== "") {
        if (!startGame) {
      setActive(true);  
      setTimeout(() => setActive(false), 1000); // remove after 1s
    }
    return;
    }
    const newBoard = [...board];
    newBoard[index] = turn;

    const newMoves = {
      ...moves,
      [turn]: [...moves[turn], index + 1],
    };
   
    setBoard(newBoard);
    setMoves(newMoves);

    // ✅ Winner check
    if (newMoves[turn].length >= 3 && checkWinner(newMoves[turn])) {
      setMsg(`🎉 Winner is ${turn}`);
      setGameOver(true);
      return;
    }

    // ✅ Draw check
    if (newBoard.every((cell) => cell !== "")) {
      setMsg("😅 It's a Draw!");
      setGameOver(true);
      return;
    }

    // ✅ Switch turn
    const nextTurn = turn === "X" ? "O" : "X";
    setTurn(nextTurn);
    setMsg(`Turn: ${nextTurn}`);
  };

  // ✅ Reset
  const resetGame = () => {
    setBoard(Array(9).fill(""));
    setTurn("X");
    setMoves({ X: [], O: [] });
    setMsg("Please click the Play Button");
    setGameOver(false);
    setStartGame(false);
    setWinningPattern([]);
    setActive(false);
  };

  // ✅ Start
  const playGame = () => {
    
    resetGame();
    setStartGame(true);
    setMsg(`Turn: X`);
  };

  return (
    <div className="game-container">
      <h1 className="title">Tic-Tac-Toe</h1>
      <p id="msg" className="message">{msg}</p>

      <div className="boxList">
        {board.map((cell, i) => (
          <button
            key={i}
            className={`box ${winningPattern.includes(i + 1) ? "winner" : ""}`}
            onClick={() => handleClick(i)}
            disabled={gameOver}
          >
            {cell}
          </button>
        ))}
      </div>

      <div className="controls">
        <button onClick={playGame} className={isActive ? "popUp" : ""}>▶️ Play</button>
        <button onClick={resetGame}>🔄 Reset</button>
      </div>
    </div>
  );
}

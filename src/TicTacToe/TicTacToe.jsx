import { useState } from "react";

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function calculateWinner(squares) {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line };
    }
  }
  return null;
}

function Square({ value, onClick, highlight }) {
  return (
    <button
      onClick={onClick}
      className={`
        flex items-center justify-center
        w-24 h-24 sm:w-28 sm:h-28
        text-5xl font-black
        rounded-2xl
        transition-all duration-200
        ${highlight ? "bg-emerald-400/20 ring-2 ring-emerald-400" : "bg-slate-800 hover:bg-slate-700"}
        ${value === "X" ? "text-sky-400" : "text-rose-400"}
        active:scale-95
        disabled:cursor-not-allowed
      `}
    >
      {value}
    </button>
  );
}

export default function TicTacToe() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [history, setHistory] = useState([]);

  const result = calculateWinner(squares);
  const winner = result?.winner;
  const winningLine = result?.line ?? [];
  const isDraw = !winner && squares.every((s) => s !== null);
  const currentPlayer = xIsNext ? "X" : "O";

  function handleClick(index) {
    if (squares[index] || winner) return;

    const next = squares.slice();
    next[index] = currentPlayer;
    setSquares(next);
    setXIsNext(!xIsNext);
  }

  function handleReset() {
    if (winner) {
      setHistory((h) => [...h, winner]);
    }
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  function handleNewMatch() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    setHistory([]);
  }

  let status;
  if (winner) {
    status = `${winner} wins!`;
  } else if (isDraw) {
    status = "It's a draw";
  } else {
    status = `${currentPlayer}'s turn`;
  }

  const xWins = history.filter((w) => w === "X").length;
  const oWins = history.filter((w) => w === "O").length;

  return (
    <div className="min-h-screen w-full bg-slate-950 flex items-center justify-center p-6">
      <div className="flex flex-col items-center gap-6">
        <div className="text-center">
          <h1 className="text-3xl font-black text-white tracking-tight">
            TIC <span className="text-sky-400">TAC</span> TOE
          </h1>
          <div className="flex justify-center gap-6 mt-2 text-sm font-semibold text-slate-400">
            <span className="text-sky-400">X: {xWins}</span>
            <span className="text-rose-400">O: {oWins}</span>
          </div>
        </div>

        <div
          className={`
            px-5 py-2 rounded-full text-sm font-bold tracking-wide uppercase
            ${winner ? "bg-emerald-400/20 text-emerald-400" : isDraw ? "bg-amber-400/20 text-amber-400" : "bg-slate-800 text-slate-300"}
          `}
        >
          {status}
        </div>

        <div className="grid grid-cols-3 gap-3 p-4 bg-slate-900 rounded-3xl">
          {squares.map((value, i) => (
            <Square
              key={i}
              value={value}
              onClick={() => handleClick(i)}
              highlight={winningLine.includes(i)}
            />
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleReset}
            className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-sm transition-colors"
          >
            {winner || isDraw ? "Play again" : "Reset"}
          </button>
          <button
            onClick={handleNewMatch}
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-sm transition-colors"
          >
            New match
          </button>
        </div>
      </div>
    </div>
  );
}

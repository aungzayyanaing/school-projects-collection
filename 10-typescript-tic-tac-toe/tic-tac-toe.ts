// ❌⭕ Tic-Tac-Toe — TypeScript
// Run:  npx tsx tic-tac-toe.ts        (or: tsc tic-tac-toe.ts && node tic-tac-toe.js)
// Demo plays a full game automatically so you can see it work.
type Player = "X" | "O";
type Cell = Player | " ";
type Board = Cell[];

const LINES: number[][] = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function printBoard(board: Board): void {
  for (let row = 0; row < 3; row++) {
    console.log(" " + board.slice(row * 3, row * 3 + 3).join(" | "));
    if (row < 2) console.log("---+---+---");
  }
  console.log();
}

function winner(board: Board): Player | null {
  for (const [a, b, c] of LINES) {
    if (board[a] !== " " && board[a] === board[b] && board[b] === board[c]) {
      return board[a] as Player;
    }
  }
  return null;
}

function play(moves: number[]): void {
  const board: Board = Array(9).fill(" ");
  let turn: Player = "X";
  console.log("❌⭕ Tic-Tac-Toe\n");
  for (const move of moves) {
    if (!Number.isInteger(move) || move < 0 || move > 8 || board[move] !== " ") throw new Error(`Invalid move: ${move}`);
    board[move] = turn;
    console.log(`${turn} plays position ${move + 1}`);
    printBoard(board);
    const win = winner(board);
    if (win) {
      console.log(`🏆 ${win} wins!`);
      return;
    }
    turn = turn === "X" ? "O" : "X";
  }
  console.log(board.every((cell) => cell !== " ") ? "🤝 It's a draw!" : "Game not finished.");
}

declare const process: { argv: string[]; exit(code: number): never };

if (process.argv.length > 2) {
  console.error("Usage: npx tsx tic-tac-toe.ts");
  process.exit(1);
}

play([0, 4, 1, 8, 2]); // X completes the top ro

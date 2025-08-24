export const getPawnMoves = (piece, board, enPassantTarget) => {
  // console.log(enPassantTarget, "enPassantTarget");
  
  const moves = [];
  const dir = piece.color === 'white' ? -1 : 1;
// console.log("En Passant Target:", enPassantTarget);

  const oneStep = piece.position + dir * 8;
  if (!board.some(p => p.position === oneStep)) {
    moves.push(oneStep);

    // First move: 2 steps forward
    const startingRow = piece.color === 'white' ? 6 : 1;
    const currentRow = Math.floor(piece.position / 8);
    const twoStep = piece.position + dir * 16;
    if (currentRow === startingRow && !board.some(p => p.position === twoStep)) {
      moves.push(twoStep);
    }
  }

  // Diagonal attacks (left and right)
  const col = piece.position % 8;

  const leftDiag = col > 0 ? piece.position + dir * 8 - 1 : null;
  const rightDiag = col < 7 ? piece.position + dir * 8 + 1 : null;

  [leftDiag, rightDiag].forEach(pos => {
    if (pos !== null) {
      const enemy = board.find(p => p.position === pos && p.color !== piece.color);
      if (enemy) moves.push(pos);
    }
  });
// En Passant check

if (enPassantTarget != null) {
  // console.log("En Passant Target:", enPassantTarget);
  
  const enPassantRow = piece.color === 'white' ? 3 : 4; 
  const pieceRow = Math.floor(piece.position / 8);
  // console.log("Piece Row:", pieceRow, "En Passant Row:", enPassantRow);
  

  if (pieceRow === enPassantRow) {
    // Left en passant
if (col > 0 && enPassantTarget === piece.position + dir * 8 - 1) {
  moves.push(piece.position + dir * 8 - 1);
  console.log("Left En Passant Move:", piece.position + dir * 8 - 1);
}

// Right en passant
if (col < 7 && enPassantTarget === piece.position + dir * 8 + 1) {
  const move=piece.position + dir * 8 + 1
  moves.push(move);
  console.log("Right En Passant Move:", move);
}

  }

}
// console.log(moves, "moves");

  return moves;
};

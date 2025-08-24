export const getKingMoves = (piece, board) => {
  const moves = [];
  const directions = [-9, -8, -7, -1, 1, 7, 8, 9];

  const src = piece.position;
  const srcRow = Math.floor(src / 8);
  const srcCol = src % 8;

  for (const dir of directions) {
    const dst = src + dir;
    if (dst < 0 || dst > 63) continue;

    const dstRow = Math.floor(dst / 8);
    const dstCol = dst % 8;

    const dRow = Math.abs(dstRow - srcRow);
    const dCol = Math.abs(dstCol - srcCol);

    // Prevent wrap across edges (must move at most 1 row and 1 col)
    if (dRow > 1 || dCol > 1) continue;

    const blocker = board.find(p => p.position === dst);
    if (!blocker || blocker.color !== piece.color) {
      moves.push(dst);
    }
  }

  return moves;
};

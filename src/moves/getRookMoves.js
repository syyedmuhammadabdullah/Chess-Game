export const getRookMoves = (piece, board) => {
    const moves = [];
    const position = piece.position;
    const row = Math.floor(position / 8);
    const col = position % 8;
  
    const directions = [-1, 1, -8, 8]; // Left, Right, Up, Down
  
    directions.forEach(dir => {
      let current = position + dir;
  
      while (current >= 0 && current < 64) {
        const currentRow = Math.floor(current / 8);
        const currentCol = current % 8;
  
        // Stop if moved to new row unexpectedly (horizontal bounds)
        if ((dir === -1 || dir === 1) && Math.floor(current / 8) !== row) break;

  
        const blockedPiece = board.find(p => p.position === current);
        if (blockedPiece) {
          if (blockedPiece.color !== piece.color) {
            moves.push(current); // Can capture
          }
          break; // Cannot move beyond
        }
  
        moves.push(current);
        current += dir;
      }
    });
  
    return moves;
}
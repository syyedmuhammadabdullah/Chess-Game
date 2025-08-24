export const getBishopMoves = (piece, board) => {
    const directions = [-9, -7, 7, 9]; // 4 diagonal directions
    const moves = [];
  
    directions.forEach(dir => {
      let pos = piece.position;
  
      while (true) {
        const row = Math.floor(pos / 8);
        const col = pos % 8;
  
        pos += dir;
  
        const newRow = Math.floor(pos / 8);
        const newCol = pos % 8;
  
        // board edge ya wrap hone se roko
        if (pos < 0 || pos > 63 || Math.abs(newRow - row) !== 1 || Math.abs(newCol - col) !== 1) {
          break;
        }
  
        const blocker = board.find(p => p.position === pos);
        if (blocker) {
          if (blocker.color !== piece.color) {
            moves.push(pos); // enemy kill allowed
          }
          break; // move yahin tak allowed hai
        }
  
        moves.push(pos);
      }
    });
  
    return moves;
}
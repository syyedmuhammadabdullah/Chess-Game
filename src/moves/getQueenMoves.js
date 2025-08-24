export const getQueenMoves = (piece, board) => {
    const moves = []
    const directions=[-9,-8,-7,-1,1,7,8,9];

    directions.forEach((dir)=>{
        let currentPos=piece.position;

        while (true) {
            const prevRow = Math.floor(currentPos / 8);
            const prevCol = currentPos % 8;
      
            currentPos += dir;
      
            const newRow = Math.floor(currentPos / 8);
            const newCol = currentPos % 8;
      
            if (currentPos < 0 || currentPos > 63) break;
      
            // 🛑 Column jump (wrap-around) — especially for diagonal & horizontal
            if (Math.abs(newCol - prevCol) > 1) break;
      
            // 🛑 For left/right only, row must stay same
            if ((dir === -1 || dir === 1) && newRow !== prevRow) break;
      
            const blocker = board.find(p => p.position === currentPos);
            if (blocker) {
              if (blocker.color !== piece.color) {
                moves.push(currentPos);
              }
              break;
            }
      
            moves.push(currentPos);
          }

    })

    return moves;
    

}
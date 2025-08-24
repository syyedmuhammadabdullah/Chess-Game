export const getKnightMoves = (piece, board) => {
    const moves = [];
    const currentPos = piece.position;
    const row = Math.floor(currentPos / 8);
    const col = currentPos % 8;

    // Knight ke possible relative moves (row, col)
    const directions = [
        [2, 1], [2, -1],
        [-2, 1], [-2, -1],
        [1, 2], [1, -2],
        [-1, 2], [-1, -2]
    ];

    directions.forEach(([dr, dc]) => {
        const newRow = row + dr;
        const newCol = col + dc;

        // Board boundaries
        if (newRow < 0 || newRow > 7 || newCol < 0 || newCol > 7) return;

        const newPos = newRow * 8 + newCol;

        const blocker = board.find(p => p.position === newPos);
        if (blocker) {
            if (blocker.color !== piece.color) {
                moves.push(newPos); // enemy capture
            }
        } else {
            moves.push(newPos); // empty square
        }
    });

    return moves;
};

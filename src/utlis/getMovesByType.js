import { getPawnMoves, getRookMoves, getBishopMoves, getKnightMoves, getQueenMoves, getKingMoves,isKingInCheck } from "../index";
export const getMovesByType = (piece, board,isKingCheck=false, enPassantTarget=null) => {
  // console.log(enPassantTarget, "enPassantTarget");
  
    switch (piece.type) {
      case 'pawn':
        return getPawnMoves(piece, board, enPassantTarget);
      case 'rook':
        return getRookMoves(piece, board);
      case 'bishop':
        return getBishopMoves(piece, board);
      case 'knight':
        return getKnightMoves(piece, board);
      case 'queen':
        return getQueenMoves(piece, board);
      case 'king':{
      const moves = getKingMoves(piece, board);
       if (isKingCheck) return moves;

          const row = piece?.color === 'white' ? 7 : 0;
          const color = piece?.color;

  if (!piece.hasMoved && !isKingInCheck(board, color)) {
    // King-side castling
    const kingSidePath = [row * 8 + 5, row * 8 + 6];
    const kingSideRook = board.find(p => p.type === 'rook' && p.color === color && p.position === row * 8 + 7 && !p.hasMoved);
    const kingSideClear = kingSidePath.every(pos => !board.find(p => p.position === pos));
    const kingSideSafe = kingSidePath.every(pos => !isKingInCheck(board, color, pos));

    if (kingSideRook && kingSideClear && kingSideSafe) {
      moves.push(row * 8 + 6); // g1/g8
    }

    // Queen-side castling
    const queenSidePath = [row * 8 + 3, row * 8 + 2];
    const queenSideRook = board.find(p => p.type === 'rook' && p.color === color && p.position === row * 8 + 0 && !p.hasMoved);
    const queenSideClear = [row * 8 + 1, ...queenSidePath].every(pos => !board.find(p => p.position === pos));
    const queenSideSafe = queenSidePath.every(pos => !isKingInCheck(board, color, pos));

    if (queenSideRook && queenSideClear && queenSideSafe) {
      moves.push(row * 8 + 2); // c1/c8
    }
  }
        return moves;
}
      default:
        return [];
    }
  };

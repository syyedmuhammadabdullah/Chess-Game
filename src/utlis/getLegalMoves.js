import { getMovesByType, isKingInCheck } from "../index";

export const getLegalMoves = (piece, board, enPassantTarget=null) => {
  const pseudoMoves = getMovesByType(piece, board,false, enPassantTarget);
  const legalMoves = [];

  for (let move of pseudoMoves) {
    let tempBoard;
    const dir = piece.color === 'white' ? -1 : 1;

const isEnPassant = 
  piece.type === 'pawn' &&
  enPassantTarget !== null &&
  (move === piece.position + dir * 8 - 1 || move === piece.position + dir * 8 + 1);

if (isEnPassant) {
  const capturedPawnPos = move - dir * 8; // pawn jo side me tha
  tempBoard = board
    .filter(p => p.position !== capturedPawnPos) // remove captured pawn
    .map(p => p === piece ? { ...p, position: move } : p);
} else {
  tempBoard = board
    .filter(p => p.position !== move)
    .map(p => p === piece ? { ...p, position: move } : p);
}


    if (!isKingInCheck(tempBoard, piece.color)) {
      legalMoves.push(move);
    }
  }

  return legalMoves;
};


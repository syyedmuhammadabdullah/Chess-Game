

import { useState } from 'react';
import { isKingInCheck, Tile, getLegalMoves,getKingPosition } from '../index';
import { initialPieces } from '../utlis/InitialPieces';
import getPiece from '../utlis/GetPiece';
import PawnPromotion from './PawnPromotion';

const Board = () => {
  const [pieces, setPieces] = useState(initialPieces);
  const [validMoves, setValidMoves] = useState([]);
  const [selectedPiece, setSelectedPiece] = useState(null);
  const [turn, setTurn] = useState('white');
  const [enPassantTarget, setEnPassantTarget] = useState(null);
  const [promotingPawn, setPromotingPawn] = useState(null);
  const [kingIndex, setKingIndex] = useState(null);

  // 🛡️ King Check / Mate / Stalemate handler
  const handleKingCheck = (updatedPieces, currentTurn = turn) => {
    const nextTurn = currentTurn === 'white' ? 'black' : 'white';
    const kingInCheck = isKingInCheck(updatedPieces, nextTurn);
    // const kingInCheck = isKingInCheck(updatedPieces, nextTurn);

    if (kingInCheck) {
      const {kingPosition,isKingCheck} = getKingPosition();
      console.log('King is in check!',isKingCheck,kingPosition);
      setKingIndex(kingPosition);
     
    }

    const opponentMoves = updatedPieces
      .filter(p => p.color === nextTurn)
      .flatMap(p => getLegalMoves(p, updatedPieces, enPassantTarget));

    if (opponentMoves.length === 0) {
      if (kingInCheck) {
        alert('♟️ Checkmate! Game Over.');
      } else {
        alert('🤝 Stalemate!');
      }
    }
  };

  // 🎯 Handle pawn promotion choice
  const handlePawnPromotion = (choice) => {
    if (!promotingPawn) return;

    const promotedPiece = {
      ...promotingPawn,
      type: choice.type,     // queen, rook, bishop, knight
      decCode: choice.decCode,
    };

    // replace pawn with promoted piece
    const updatedPieces = pieces.filter(p => p.position !== promotingPawn.position);
    updatedPieces.push(promotedPiece);

    setPieces(updatedPieces);
    setPromotingPawn(null);

    const nextTurn = turn === 'white' ? 'black' : 'white';
    setTurn(nextTurn);
    handleKingCheck(updatedPieces, turn);
  };

  // 🎮 Main board click logic
  const handleTileClick = (index) => {
    const pieceAtTile = pieces.find((p) => p.position === index);

    if (selectedPiece && selectedPiece.color === turn) {
      if (validMoves.includes(index)) {
        // ✅ move allowed → piece move karo
        let updatedPieces = pieces.filter(p => p.position !== selectedPiece.position);

        const isEnPassant = selectedPiece.type === 'pawn' && index === enPassantTarget;

        if (isEnPassant) {
          const capturedPawnPos = selectedPiece.color === 'white' ? index + 8 : index - 8;
          updatedPieces = updatedPieces.filter(p => p.position !== capturedPawnPos);
        } else {
          updatedPieces = updatedPieces.filter(p => p.position !== index); // normal capture
        }

        const updatedPiece = { ...selectedPiece, position: index, hasMoved: true };
        updatedPieces.push(updatedPiece);

        // 🟡 Pawn Promotion
        if (
          updatedPiece.type === 'pawn' &&
          ((updatedPiece.color === 'white' && Math.floor(updatedPiece.position / 8) === 0) ||
            (updatedPiece.color === 'black' && Math.floor(updatedPiece.position / 8) === 7))
        ) {
          // pawn ko remove karo, modal dikhao
          updatedPieces = updatedPieces.filter(p => p.position !== updatedPiece.position);
          setPieces(updatedPieces);
          setPromotingPawn(updatedPiece);
          return;
        }

        // 🟡 En Passant target set
        if (selectedPiece.type === 'pawn' && Math.abs(selectedPiece.position - index) === 16) {
          const dir = selectedPiece.color === 'white' ? -1 : 1;
          setEnPassantTarget(selectedPiece.position + dir * 8);
        } else {
          setEnPassantTarget(null);
        }

        // 🏰 Castling
        const isCastlingMove = selectedPiece.type === 'king' && Math.abs(index - selectedPiece.position) === 2;
        if (isCastlingMove) {
          const row = selectedPiece.color === 'black' ? 0 : 7;

          // King-side castling
          if (index === row * 8 + 6) {
            const rookFrom = row * 8 + 7;
            const rookTo = row * 8 + 5;
            updatedPieces = updatedPieces.map(p =>
              p.position === rookFrom && p.color === selectedPiece.color && p.type === 'rook'
                ? { ...p, position: rookTo, hasMoved: true }
                : p
            );
          }

          // Queen-side castling
          if (index === row * 8 + 2) {
            const rookFrom = row * 8 + 0;
            const rookTo = row * 8 + 3;
            updatedPieces = updatedPieces.map(p =>
              p.position === rookFrom && p.color === selectedPiece.color && p.type === 'rook'
                ? { ...p, position: rookTo, hasMoved: true }
                : p
            );
          }
        }

        // ✅ Update board state
        setPieces(updatedPieces);
        setSelectedPiece(null);
        setValidMoves([]);
        setKingIndex(null);

        const nextTurn = turn === 'white' ? 'black' : 'white';
        setTurn(nextTurn);
        handleKingCheck(updatedPieces, turn);

      } else if (selectedPiece===selectedPiece) {
        setSelectedPiece(null);
         setValidMoves([]);
      }
      else if (pieceAtTile && pieceAtTile.color === selectedPiece.color) {
        // 🔄 Select another piece of same color
        const moves = getLegalMoves(pieceAtTile, pieces, enPassantTarget);
        setSelectedPiece(pieceAtTile);
        setValidMoves(moves);
      } else {
        // ❌ Invalid click
        setSelectedPiece(null);
        setValidMoves([]);
      }
    } else {
      if (pieceAtTile) {
        const moves = getLegalMoves(pieceAtTile, pieces, enPassantTarget);
        setSelectedPiece(pieceAtTile);
        setValidMoves(moves);
      }
    }
  };

  // ♟️ Board tiles render
  const tiles = Array.from({ length: 64 }, (_, index) => {
    const row = Math.floor(index / 8);
    const col = index % 8;
    const isLight = (row + col) % 2 === 0;
    const pieceAtTile = pieces.find(piece => piece.position === index);

    const isHighlighted = selectedPiece?.color === turn && validMoves?.includes(index);
    const isEnPassantCapture =
      validMoves?.includes(index) &&
      enPassantTarget === index &&
      selectedPiece?.type === 'pawn';
    const isCaptureMove =
      validMoves?.includes(index) &&
      pieceAtTile &&
      pieceAtTile.color !== selectedPiece?.color &&
      selectedPiece?.color === turn;
    const isKingInCheckTile = kingIndex === index; 
    
    return (
      <Tile
        key={index}
        isLight={isLight}
        onClick={() => handleTileClick(index)}
        isCaptureMove={isCaptureMove}
        isHighlighted={isHighlighted}
        selectedPiece={selectedPiece}
        child={pieceAtTile && getPiece(pieceAtTile)}
        isEnPassantCapture={isEnPassantCapture}
        isKingInCheck={isKingInCheckTile}
      
        turn={turn}
   
      />
    );
  });

  return (
    <>
      <div>Current turn: {turn}</div>

      <div className="relative justify-evenly grid grid-cols-[30px_minmax(250px,_1fr)_30px] gap-1 grid-rows-[30px_1fr_30px] select-none" >

  {/* Top Letters */}
  <div className="col-span-3 grid grid-cols-8 place-items-center px-6 font-semibold">
    {Array.from({ length: 8 }).map((_, i) => (
      <span key={`col-top-${i}`}>{String.fromCharCode(97 + i)}</span>
    ))}
  </div>

  {/* Left Numbers */}
  <div className="grid grid-rows-8 place-items-center font-semibold">
    {Array.from({ length: 8 }).map((_, i) => (
      <span key={`row-left-${i}`}>{8 - i}</span>
    ))}
  </div>

  {/* Chessboard */}
  <div className={`col-start-2 col-end-3 grid grid-cols-8  place-items-center ${turn === 'white' ? 'rotate-0' : 'rotate-180'} transition-transform duration-800 ease-in-out`}>
    {tiles}
  </div>

  {/* Right Numbers */}
  <div className="grid grid-rows-8 place-items-center font-semibold">
    {Array.from({ length: 8 }).map((_, i) => (
      <span key={`row-right-${i}`}>{8 - i}</span>
    ))}
  </div>

  {/* Bottom Letters */}
  <div className="col-span-3 grid grid-cols-8 place-items-center px-6 font-semibold">
    {Array.from({ length: 8 }).map((_, i) => (
      <span key={`col-bottom-${i}`}>{String.fromCharCode(97 + i)}</span>
    ))}
  </div>
</div>


     





      {promotingPawn && (
        <PawnPromotion
          pawnColor={promotingPawn.color}
          handlePawnPromotion={handlePawnPromotion}
        />
      )}
    </>
  );
};

export default Board;

import { Pawn, Rook, Knight, Bishop, Queen, King } from '../index';


  const getPiece = (piece) => {
    const props = { type: piece.type, color: piece.color };
    switch (piece.type) {
      case 'pawn':
        return <Pawn {...piece} />;
      case 'rook':
        return <Rook {...piece} />;
      case 'knight':
        return <Knight {...piece} />;
      case 'bishop':
        return <Bishop {...piece} />;
      case 'queen':
        return <Queen {...piece} />;
      case 'king':
        return <King {...piece} />;
      default:
        return null;
    }
  };
  
  export default getPiece
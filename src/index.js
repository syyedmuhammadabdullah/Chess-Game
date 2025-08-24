// all components import exported from here

import Board from "./components/Board";
import Tile from "./components/Tile";

//pieces
import Pawn from "./components/Pawn";
import Rook from "./components/Rook";
import Knight from "./components/Knight";
import Bishop from "./components/Bishop";
import Queen from "./components/Queen";
import King from "./components/King";

//moves
import { getPawnMoves } from './moves/getPawnMoves.js'
import { getRookMoves } from './moves/getRookMoves.js'
import { getKnightMoves } from './moves/getKnightMoves.js'
import { getBishopMoves } from './moves/getBishopMoves.js'
import { getQueenMoves } from './moves/getQueenMoves.js'
import { getKingMoves } from './moves/getKingMoves.js'

//utlis
import { getMovesByType } from './utlis/getMovesByType.js'
import { isKingInCheck, getKingPosition } from './utlis/isKingInCheck.js'
import { getLegalMoves } from './utlis/getLegalMoves.js'

export { getLegalMoves,
     getMovesByType,
      isKingInCheck,
       Board,
        Tile,
         Pawn,
          Rook,
           Knight,
            Bishop,
             Queen,
              King,
               getPawnMoves,
                getRookMoves,
                 getKnightMoves,
                  getBishopMoves,
                   getQueenMoves,
                    getKingMoves,
                     getKingPosition 
                };
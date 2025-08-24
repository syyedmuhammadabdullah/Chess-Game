import { getMovesByType } from "../index";

let kingPosition=null;
let isKingCheck=false;
export const isKingInCheck = ( board,color) => {

    const king=board.find(p=>p.type==='king' && p.color===color)
    const oponentColor=color==='white'?'black':'white'
    const oponentPieces=board.filter(p=>p.color===oponentColor)
    for (const piece of oponentPieces) {
       
        const moves=getMovesByType(piece,board,true)
        if(moves.includes(king.position)){
            isKingCheck=true;
            kingPosition=king.position

            return true
        } 
    }
    return false;
    };

    export const getKingPosition=()=>{
        return {kingPosition,isKingCheck}
    }




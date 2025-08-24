import React from 'react'

const Tile = ({ isLight, child, onClick, isHighlighted,isCaptureMove,isEnPassantCapture,isKingInCheck,turn }) => {


  return (
    <>
    <div
      className={`${isLight ? 'bg-gray-200' : 'bg-gray-400'}
      ${isKingInCheck? 'bg-red-400' : ''}
      ${isHighlighted ? ' bg-green-500' : ''} 
      ${isCaptureMove ? ' bg-red-500' : ''}
      ${isEnPassantCapture ? ' bg-yellow-500' : ''}
      ${turn === 'white' ? 'rotate-0' : 'rotate-180'}
      tiles h-[40px] w-[40px] lg:h-[70px] lg:w-[70px] border-2 flex justify-center items-center text-xl lg:text-4xl`}
      onClick={onClick} >
        {/* {letter} */}
      
      
      {child}
    </div>
        </>
  )
}

export default Tile
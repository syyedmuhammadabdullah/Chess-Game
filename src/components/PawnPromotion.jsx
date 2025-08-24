
const PawnPromotion = ({ pawnColor, setPawnPromotion, handlePawnPromotion = () => {} }) => {
  let arr = [
    {
      type: "queen",
      decCode: pawnColor === "black" ? "./bQ.svg" : "./wQ.svg",
      color: pawnColor === "white" ? "black" : "white"
    },
    {
      type: "bishop",
      decCode:pawnColor === "black" ? "./bB.svg" : "./wB.svg",
       color: pawnColor === "white" ? "black" : "white"
    },
    {
      type: "knight",
      decCode:pawnColor === "black" ? "./bN.svg" : "./wN.svg",
       color: pawnColor === "white" ? "black" : "white"
    },
    {
      type: "rook",
      decCode: pawnColor === "black" ? "./bR.svg" : "./wR.svg",
     color: pawnColor === "white" ? "black" : "white"
    }
  ];

  return (
    <div className='pawn-promotion absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  bg-zinc-400 w-[150px] xl:w-[200px]  z-10 items-center rounded-2xl cursor-pointer  flex flex-col justify-evenly p-1'>
      {arr.map((item) => (
        <div
          key={item.type}
          onClick={() => handlePawnPromotion(item)}
          className='flex flex-col justify-center items-center'
        >
          <img src={item.decCode} alt={item.type} className='w-[30px] h-[30px]' />
           {item.type.toLocaleUpperCase()}
        </div>
      ))}
    </div>
  )
}

export default PawnPromotion

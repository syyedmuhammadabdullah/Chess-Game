import { useState } from 'react'
import { Board } from './index'
import PawnPromotion from './components/PawnPromotion'
function App() {

  return (
<>
<div className="flex flex-col items-center justify-center h-screen p-12 ">
<Board />
{/* <PawnPromotion /> */}
</div>
</>
  )
}

export default App

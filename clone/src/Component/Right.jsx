import React from 'react'
import imgs from "../assets/react.svg"
const Right = () => {
  return (
    <div className=' w-full h-screen flex flex-col justify-center items-center text-center'>
   
   <img src={imgs}alt="" className='w-50' />

      <h1 className='uppercase text-3xl mt-7'>Chat anyytime anywhrere</h1>

    </div>
  )
}

export default Right

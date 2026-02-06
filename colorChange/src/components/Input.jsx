import React, { useState } from 'react'

function Input({color,setColor}) {
    const changeColor=()=>{
       console.log(color);
       
    }

  return (
    <div>
      <input
       className='input'
       type="text"
       value={color}
       placeholder='Enter Color'
       onChange={(e)=> setColor(e.target.value)
       }/>
    <button 
      className='button'
      type='submit'
      onClick={changeColor}>Submit</button>
    </div>
  )
}

export default Input

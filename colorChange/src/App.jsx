import { useState } from 'react'
import Input from './components/Input'

import './App.css'

function App() {
  const [color, setColor] = useState('')

  return (
    <>
    <div className='box'
    style={{
      backgroundColor:color}}
    ></div>
      <Input color={color} setColor={setColor}/>
     </>
  )
}

export default App

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from '../components/Card'

function App() {
  const [count, setCount] = useState(0)

  let myobj={
    username:"karitk",
    age:20
  }

  return (
    <>
     <h1 className='bg-green-400 text-black p-4 rounded-2xl mb-4'>tailwind test</h1>
    
      <Card username="kartik" btnText="click me" wirte="this is my first photo"/> 
       <Card username="sameer "btnText="visit me" wirte="this is my second photo"/> 
      

    </>
  )
}

export default App

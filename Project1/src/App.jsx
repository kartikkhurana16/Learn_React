import { useState } from 'react'

function App() {
  const [color, setColor] = useState("olive")

 return (
  <div className='h-screen w-full duration-200'
  style={{backgroundColor: color}}>

    <div className='fixed justify-center bottom-12 flex flex-wrap inset-x-2 px-2'>

      <div className='flex flex-wrap gap-3 justify-center bg-white px-3 py-2 rounded-3xl shadow-lg font-medium'>
        <button 
        onClick={()=>setColor("red")}
        className='outline-none px-4 rounded-full text-white shadow-lg'
        style={{backgroundColor:"red"}}>RED</button>
        <button onClick={()=>setColor("lightblue")} className='outline-none px-4 rounded-full text-black shadow-lg'
        style={{backgroundColor:"lightblue"}}>BLUE</button>
        <button onClick={()=>setColor("green")} className='outline-none px-4 rounded-full text-white shadow-lg'
        style={{backgroundColor:"green"}}>GREEN</button>
        <button onClick={()=>setColor(" black")} className='outline-none px-4 rounded-full text-white shadow-lg'
        style={{backgroundColor:"black"}}>BLACK</button>
        <button onClick={()=>setColor("yellow")} className='outline-none px-4 rounded-full text-black shadow-lg'
        style={{backgroundColor:"yellow"}}>YELLOW</button>
        <button onClick={()=>setColor("orange")} className='outline-none px-4 rounded-full text-black shadow-lg'
        style={{backgroundColor:"orange"}}>ORANGE</button>
        <button onClick={()=>setColor("grey")} className='outline-none px-4 rounded-full text-black shadow-lg'
        style={{backgroundColor:"grey"}}>GREY</button>
        <button onClick={()=>setColor("white")} className='outline-none px-4 rounded-full text-black shadow-lg'
        style={{backgroundColor:"white"}}>WHITE</button>
      </div>
    </div>
  </div>

 )

}

export default App

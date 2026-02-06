import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

let [counter, setCounter] =useState(10)

  // let counter=16;

  const addvalue=()=>{
    // counter=counter+1;
    if(counter>=20){
      alert("can't exceed 20")
    }
    else{
    setCounter((prevcounter)=> prevcounter+1);
    setCounter((prevcounter)=> prevcounter+1);
    setCounter((prevcounter)=> prevcounter+1);
    setCounter((prevcounter)=> prevcounter+1);
    console.log(counter);
    }    
  }
  const removevalue=()=>
  {
    if(counter<=0){
      alert("cant go below '0'")
    }
    else{
    setCounter(counter-1);
  }
}
  return (
    <>
    <h1>chai or react</h1>
    <h2>counter value {counter}</h2>



    <button onClick={addvalue}>add {counter}</button>
    <br/>
    <button onClick={removevalue}>remove {counter}
    </button>
    </>
  )
}

export default App

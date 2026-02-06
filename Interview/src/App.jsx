import { useState } from 'react'
import './App.css'

function App() {
  console.log("app render",Math.random());
  
  // const [value, setvalue] = useState(0)
  const [value, setvalue] = useState({
    value:0
  })

  // let multipledvalue=value*5

  const multiply =()=>{
    // console.log(value*5);
    // setvalue({
    // value:0,
    // })
    // console.log("logg");



    // setvalue(value+1)
    // console.log(value);
    
    setvalue({
      value:value.value+1
    })
      console.log(value.value);


  }
  return (
    <>
    <h1> Main Value: {value.value}</h1>
    <button onClick={multiply}> Click to multiple by 5</button>
    {/* <h2> multipled Valued : {multipledvalue} </h2> */}
     </>
  )
}

export default App

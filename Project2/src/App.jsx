import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length ,setlenght]=useState(99)
  const [number ,setnumAllow]=useState(false)
  const [char ,setCharaAllow]=useState(false)
  const [pass ,setPass]=useState("")

  const passwordref=useRef(null)

  const passGenrator=useCallback(()=>{
    let pass=""
    let str="qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM"
    if(number) str+='1234567890'
    if(number) str+='!@#$%^&*()_+}{|":<>?/.,;'

    for(let i=1;i<=length;i++){
      let char=Math.floor(Math.random()*str.length+1)
      pass+=str.charAt(char)
    }
    setPass(pass)
          // console.log(pass);
  },[length,char,number,setPass])
 useEffect(()=>{
  passGenrator()
 }, [length,char,passGenrator,number])

 const copypasstoclipboard=useCallback(()=>{
  passwordref.current?.select();
// passwordref.current?.setSelectionRange(0,200);
  window.navigator.clipboard.writeText(pass)
 },[pass])
  return (
  <div className=' py-8 bg-gray-800 shadow-md rounded-xl px-0.5 my-6 text-orange-400'>
    <h1 className='text-white text-2xl pb-10 text-center'>Password Genterator</h1> 
    <div className='Flex shadow  rounded-lg pb-5 w-full h-auto overflow-hidden mb-4'>
    <input
    type="text"
     value={pass}
     className="outline-none text-left text-2xl w-10/12 rounded-s-lg py-1 px-3"
     placeholder='Password'
     ref={passwordref}
     />
    <button  onClick={copypasstoclipboard} className='outline-none text-2xl w-auto
     rounded-e-lg bg-blue-600 size-auto text-white px-3 py-1 shrink-0 cursor-pointer hover: hover:text-black '>copy</button>

    </div>
    <div className='flex px-20 ml-6 text-sm text-center mb-4 gap-x-7'>
      <div className="flex items-center text-lg text-white gap-x-7">
        <input type="range"
        min={6}
        max={100}
        value={length}
        className='cursor-pointer'
        onChange={(e)=>
          {setlenght(e.target.value)}
        }/>
        <label>Lenght : {length}</label>
      </div>
      <div className='flex items-center text-lg text-white gap-x-1'>
        <input type="checkbox"
              defaultChecked={number}
              id='inputnumber'
              className='cursor-pointer'
              onChange={()=>{setnumAllow((e)=>!e);
              }}/>
        <label htmlFor='inputnumber'> Numbers </label>
      </div>
      <div className='flex items-center text-lg text-white gap-x-1'>
        <input type="checkbox"
              defaultChecked={char}
              id='characterinput'
              className='cursor-pointer'
              onChange={()=>{setCharaAllow((e)=>!e);
              }}/>
        <label htmlFor='characterinput'> Characters</label>
      </div>
    </div>
  </div>

  )
}

export default App

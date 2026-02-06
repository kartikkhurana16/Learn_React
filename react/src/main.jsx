import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

function Myapp(){
  return (
    <div>
      <h1>custom app  !</h1>
    </div>
  )
}


// const ReactElement = {
//     type: 'a',
//     props:{
//         href:"https://google.com",
//         target:'_blank'
//     },
//     children:'click to visit google'
// }

const anotherELement = (
  <a href="https://google.com" target='_blank'> visit google</a>
  // <google.com" target='_blank'>visit google</a>
)

const another="ghello"

const ReactElement=React.createElement(
  'a',
  {href:'https://google.com', target:'_blank'},
  'click me to visit ggole',
  another
)

ReactDOM.createRoot(document.getElementById('root')).render(

  ReactElement
  
)

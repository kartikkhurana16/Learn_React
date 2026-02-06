import { useState } from 'react'
import './App.css'
import { TodoProvider } from './Context/Todocontext'
import { useEffect } from 'react'
import TodoForm from './Components/TodoForm'
import TodoItem from './Components/Todoitem'

function App() {
  const [todos,Settodos]=useState([])
  const addTodo=(todo)=>{
    Settodos((prev)=>[...prev,{id:Date.now(),...todo}])
  }
  const updateTodo=(id,todo)=>{
    Settodos((prev)=>prev.map((prevtodo)=>(prevtodo.id===id?todo:prevtodo)))
  }
  const deleteTodo=(id)=>{
    Settodos((prev)=> prev.filter((todoprev)=>todoprev.id!==id))
  }
  const toggleComplete=(id)=>{
    Settodos((prev)=>prev.map((prevtodo)=>prevtodo.id===id?{...prevtodo,completed:!prevtodo.completed}:prevtodo))
  }
  useEffect(()=>{
   const todos=JSON.parse(localStorage.getItem("todos"))
    if(todos&&todos.length>0) {
      Settodos(todos)
    }
  },[])

  useEffect(()=>{
    localStorage.setItem("todos",JSON.stringify(todos))
  },[todos])

  return (
    <TodoProvider value={{todos,addTodo,deleteTodo,updateTodo,toggleComplete}}>
    <div className="bg-[#172842] min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    <div className="mb-4">
                       <TodoForm/>
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                        {todos.map((todo)=> (
                          <div className='w-full' key={todo.id}>
                            <TodoItem todo={todo}/>
                          </div>
                        ))}
                    </div>
                </div>
            </div>
    </TodoProvider>
  )
}

export default App

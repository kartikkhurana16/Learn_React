import React from 'react'
import { useState } from 'react';


export default function App() {
  const [write,Setwrite]=useState('')
  const [todos,Settodos]=useState([])
  
  const handleAdd=(e)=>{
    e.preventDefault()
    if(write ==='')return;
    Settodos([write])
    Setwrite('')
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-sm p-8">
        
        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          My Todo List
        </h1>

        {/* Input Section */}
        <div className="flex gap-4 mb-8">
          <input
            type="text"
            placeholder="Add a new task..."
            value={write}
            onChange={(e)=>{
              return Setwrite(e.target.value)}}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none"
          />
          <button 
          onClick={handleAdd}
          className="px-6 py-3 bg-indigo-500 text-white rounded-lg font-medium">
            Add
          </button>
        </div>

        {/* Todo Items */}
        <div className="space-y-4">
          {todos.map((todos,index)=>(
            <div key={index}
              className="flex items-center gap-4 bg-gray-50 rounded-lg p-4">
          
            <input type="checkbox" className="w-5 h-5" />
            <span className="text-gray-800">
              {todos}
            </span>
          </div>
          ))}

        </div>
      </div>
    </div>
  );
}
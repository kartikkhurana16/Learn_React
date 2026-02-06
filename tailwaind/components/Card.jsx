import React from 'react'

function Card({username, btnText="visit me",wirte}) {
    console.log(username);
    
  return (
   <div className="relative h-[400px] w-[300px] rounded-md overflow-hidden">
  <img
     src="https://images.unsplash.com/photo-1546619329-7b0f414d7c1b?auto=format&fit=crop&w=800&q=60"
    alt="Airmax Pro"
    className="h-full w-full object-cover"
  />

  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>

  <div className="absolute bottom-4 left-4 text-left">
    <h1 className="text-lg font-semibold text-white">{username}</h1>
    <p className="mt-2 text-sm text-gray-300">
     {wirte}
    </p>
    <button className="mt-2 inline-flex cursor-pointer items-center text-sm font-semibold text-white">
      {btnText}
    </button>
  </div>
</div>
  )
}

export default Card

import React from 'react'

export default function Header() {
  return (
<div className="absolute top-0 left-40  right-40 bg-[#3c3d3c] py-4 rounded-4xl">
  <div className="flex justify-between items-center px-4 py-4">
    <h1 className="text-white mx-4">BookApp</h1>
    <p className="text-white mx-4 text-xl">Designed by <span className='text-blue-400 inline'>Azolfagharir</span></p>
  </div>
</div>
)
}

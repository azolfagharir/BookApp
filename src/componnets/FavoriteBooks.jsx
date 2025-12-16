import React from 'react'

export default function FavoriteBooks({Title, Image}) {
  return (
    <div className='text-white rounded-2xl bg-[#cccccc] p-4 w-80 mb-4'>
      <img src={Image} alt={Title} className='w-8'/>
      <h2 className=''>{Title}</h2>
    </div>
  )
}

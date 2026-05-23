import React from 'react'

const card = (Props) => {
  return (
   <div className='relative h-[450px] w-[250px] rounded-[30px] overflow-hidden flex gap-2.5'>
     {/* Image */}
      <img
        className='absolute top-0 left-0 h-full w-full object-cover'
        src={Props.image}
        alt="girl"
      />

      {/* Overlay */}
      <div className='absolute top-0 left-0 z-10 h-full w-full p-7'>
        <div className=' text-2xl font-bold text-black rounded-full bg-amber-50 h-10 w-10 flex items-center justify-center'>
          {Props.id}
        </div>
        <div className='text-xl text-white pt-55'>
          <p >{Props.title}</p>
        </div>
        <div  className='flex items-center justify-center  text-black font-medium p-5'>
          <button className='h-10 w-20 rounded-3xl bg-blue-400 text-x'>stastified</button>
        <button className='h-10 w-10 rounded-full bg-blue-400 text-xl'><i class="ri-arrow-right-line"></i></button>
        </div>
      </div>
   </div>
  )
}

export default card

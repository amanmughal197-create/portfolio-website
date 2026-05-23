import React from 'react'
import Leftcontent from './Section1/Leftcontent'
import RightContent from './Section1/RightContent'

const Page1 = () => {
  return (
    <div  className='flex  w-full h-full items-center justify-between '>
      <Leftcontent/>
      <RightContent/>
    </div>
    
  )
}

export default Page1

import React from 'react'

const Hero2 = () => {
  return (
      <div>
    
        <h3 className='mb-7 leading-[1.1] text-3xl font-bold '> E-com market is expected <br/> to exceed $300B in 2027     </h3>

        <p className='flex pl-10 text-gray-600 ' >

           In india MSME contribution to e tailing <br/> sales is expected to grow between 65-70% <br/> annually to reach USD50Bn by FY 2027    
        </p>
         <div className='flex gap-5'>
         <div className='relative  h-45 w-50 bg-blue-500 mt-20  rounded-2xl'>
            <div className='h-15 w-15 bg-amber-50 rounded-full ml-40 flex items-center justify-center '>
                <i class="ri-arrow-right-up-line  text-4xl"></i>
            </div >
            <div className='pl-5 text-amber-50'>
                <h1 className='text-3xl font-bold'>26,7% </h1>
                <p>Expected annual growth <br /> of eCom market size</p> 

            </div>
             
         </div>
         <div className='h-45 w-50 bg-green-300 mt-20  rounded-2xl'>
              <div className='h-15 w-15 bg-amber-50 rounded-full ml-40 flex items-center justify-center '>
                <i class="ri-arrow-right-up-line  text-4xl"></i>
            </div>
            <div className='pl-5 text-black'>
                <h1 className='text-3xl font-bold'>25% </h1>
                <p>Expected annual growth <br /> of eCom market size</p> 

            </div>
             

         </div>
      </div>
       <div className="mt-16 flex flex-col   whitespace-nowrap ">
  
  <div className="w-16 h-[1px] bg-gray-300 mb-4 "></div>

  <p className="text-sm text-gray-500 leading-6  ">
    Crafted with ❤️ by
  </p>

  <a
    href="www.linkedin.com/in/aman-masih-20a50a410"
    target="_blank"
    className="text-lg font-semibold text-black hover:text-blue-600 transition duration-300   "
  >
    Aman Mughal
  </a>

  <p className="text-xs text-gray-400 mt-1 ">
    Frontend Developer
  </p>

</div>
    </div>
  )
}

export default Hero2

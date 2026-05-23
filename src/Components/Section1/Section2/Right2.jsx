import React from 'react'

const Right2 = () => {
  const charData = [
    { year: 2019, value: 43 },
    { year: 2020, value: 54 },
    { year: 2021, value: 71 },
    { year: 2022, value: 88 },
    { year: 2023, value: 110 },
    { year: 2024, value: 141 },
    { year: 2025, value: 184 },
    { year: 2026, value: 243 },
    { year: 2027, value: 303 },
  ];

  return (
    <div className=' p-10 w-1/2 h-screen ml-5 mr-10 flex items-end gap-4 relative'>
      <div className="  border-t-2  border-black w-110 absolute bottom-125 left-14 "></div>
     <div className='relative pb-120'>
       <button className =" absolute bg-blue-500 items-center justify-center p-2 rounded-2xl flex ml-50  whitespace-nowrap mb-110">26.7% CAGR</button>
</div>
     
      <div className=" relative border-l-2 border-black h-70   mb-45  "></div>

      {charData.map((item, index) => (
        <div key={index} className='flex flex-col items-center mb-30'>

          <div 
            className='w-10 bg-blue-500 rounded-t-lg'
            style={{ height: `${item.value}px` }}
          >
          </div>

          <p className='mt-2 text-sm'>{item.year}  </p>

          

        </div>
        
      ))}
     

    </div>
  )
}

export default Right2
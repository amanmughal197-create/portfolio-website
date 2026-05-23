import Section1 from './Components/Section1/Section1'
import Section2 from './Components/Section1/Section2/Section2'

const App = () => {
  return (
    <div>
      <Section1/>
        <div className='w-full h-[1px] mt-15 bg-gray-400 my-5'></div>
      <Section2/>
    </div>
  )
}

export default App

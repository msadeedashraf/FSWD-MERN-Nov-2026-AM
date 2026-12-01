import { useState } from 'react'
import './App.css'

function App() {

  const [color, setColor] = useState('Blue')
  
  console.log(color);
  //console.log(setColor('Orange'))

  return (
   <>
   <h1>useState Example</h1>
   <p>The color selected is {color}</p>
   <button onClick={()=> setColor('Yellow')} >Yellow</button>
   <button onClick={()=> setColor('Purple')}>Purple</button>
   <button onClick={()=> setColor('Orange')}>Orange</button>
   <button onClick={()=> setColor('Yellow')}>Green</button>

   </>
  )
}

export default App

// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { useState } from 'react'
import './App.css'

//why we need {} inside () when create function with parameter
const ColorPicker = ({onColorChange}) =>{
  return(
    <input type="color" onChange={(e) => onColorChange(e.target.value)} />
  )
}

function App() {
  const [bg, setBg] = useState("#ffffff")
  return (
    <div style={{backgroundColor: bg, height: '100vh'}}>
      <ColorPicker onColorChange={setBg} />
    </div>
  )
}

export default App

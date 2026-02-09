import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function App() {
const [list,setList] = useState(["Task 1"])
const [input,setInput] = useState("")
const handleAdd = () => {
  //Task: Add "New Task to the list without loading old data"
  // setList([...list,"New Task"])
  setList([...list,input])
}
  return (
    <div>
      <input type="text" value={input} placeholder='Enter you task' onChange={ (e) => setInput(e.target.value)}/>
      <button onClick={handleAdd}>Add item</button>

      {/* First we need to use ul cuz it's a list */}
      {/* After that use {} to use javascript */}
      <ul>
        {list.map( (task) => 
          <li>{task}</li>
        )}
      </ul>
      
    </div>
  )
}

export default App

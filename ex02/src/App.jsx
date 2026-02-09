import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

const TaskItem = () => <li>Individual Task</li>

const TaskContainer = () => {
  return (
    <fieldset style={{display: 'flex', flexDirection: 'column',justifyContent: 'center', alignItems: 'center'}}>
      <legend>My List</legend>
      {/* Render 3 TaskItems here */}
      <TaskItem />
      <TaskItem />
      <TaskItem />
    </fieldset>
  )
}

function App() {
  // const [count, setCount] = useState(0)

  return (
    <TaskContainer />
  )
}

export default App

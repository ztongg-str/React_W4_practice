import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

function App() {
  const [search,setSearch] = useState("")
  const items = ["Apple","Banana","Cherry"]
  const filterItems = items.filter(item => item.includes(search))
  return (
    <div>
      <input type="text" onChange={ (e)=> setSearch(e.target.value)} />
      <ul>
        {filterItems.map( (item)=> (
          <li value={item}>{item}</li>
        ))}
      </ul>
    </div>

  )
}

export default App

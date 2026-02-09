// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function ProfileIcon({user}){
  return (
    <div>
      {/* TODO: Display the user name here */}
      {user}
    </div>
  )
}

function Header({user}){
  return(
    <header>
      <ProfileIcon user={user}/>
    
    </header>
  )
}

function App() {
  const user = "John Doe"

  return (
    <div>
      <Header user={user}/>
    </div>
  )
}
//why when i use val ={user} it doesn't show anything
//why it need to be user={user}
// ans: user is from the parameter, and {user} is from the const in function called App
export default App

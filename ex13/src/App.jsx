// // import { useState } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from '/vite.svg'
// import './App.css'

import "./index.css";
// import "tailwindcss";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Paragraph } from "../components/Main";
function App() {
  const head = "WELCOMES !";
  const main =
    "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatestemporibus soluta non quod facilis. Placeat libero totam vero minima, exeius consequatur. Excepturi, maxime? In impedit ad dolores fugit quia.";
  const foot = "You can find the React doc at https//react.dev/";
  return (
    <>
      <div className=" min-h-screen bg-gray-700">
        <p>Hello</p>
        <Header text={head} />
        <Paragraph text={main} />
        <Footer text={foot} />
      </div>
    </>
  );
}

export default App;

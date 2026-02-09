// import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
import "./App.css";

function Header({ text }) {
  return (
    <h1 className=" text-orange-400 text-6xl p-20 rounded-2xl shadow-2xl">
      {text}
    </h1>
  );
}

function Paragraph({ text }) {
  return (
    <p className="text-gray-300 text-center m-20 px-20 text-3xl p-20 rounded-2xl shadow-2xl">
      {text}
    </p>
  );
}

function App() {
  const headd = "WELCOME TO THIS COURSEee!";
  const para =
    "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatestemporibus soluta non quod facilis. Placeat libero totam vero minima, exeius consequatur. Excepturi, maxime? In impedit ad dolores fugit quia.";
  return (
    <div className=" bg-gray-800 font-sans min-h-screen h-full flex flex-col justify-evenly items-center ">
      <Header text={headd} />

      <Paragraph text={para}/>
    </div>
  );
}

export default App;

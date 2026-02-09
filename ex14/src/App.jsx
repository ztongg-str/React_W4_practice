import { useState } from "react";
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import "./App.css";

function Header({ title }) {
  return <h1>{title}</h1>;
}

function SubHead() {
  return (
    <div>
      <h2>The Date now is:</h2>
      {/* <h2>To show Date and Time with letter, EX:wed 26</h2>
      <h2>{new Date().toString()}</h2>
      <br /> */}
      <h2>To show date and time</h2>
      <h2>{new Date().toLocaleString()}</h2>
      <h2>To show time only</h2>
      <h2>{new Date().toLocaleTimeString()}</h2>
    </div>
  );
}

function Foot({ text, para }) {
  return (
    <div>
      {text}
      {para}
    </div>
  );
}
function App() {
  return (
    <div>
      <Header title={"The amazing atomic clock"} />
      <SubHead />
      <Foot text={"Did you know?"} para="The implement of Freenwich Mean Time was the first step to determine the time zone of other countries in regard to GMT +o."/>
    </div>
  );
}

export default App;

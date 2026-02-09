import { useState } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  return (
    <form>
      <input type="text" placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
      <input type="text" placeholder="Description" onChange={(e)=> setDesc(e.target.value)}/>
      <p>
        Preview: {title} - {desc}
      </p>
    </form>
  );
}

export default App;

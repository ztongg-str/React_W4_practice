// import { useState } from "react";
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import "./App.css";
function TaskList({ tasks }) {
  return (
    <ul>
      {tasks.map((task, index) => (
        <li key={index}>{task}</li>
      ))}
    </ul>
  );
}

function EmptyMessage() {
  return <p>No tasks available. Please add a task.</p>;
}

function App() {
  const tasks = ["taaks"];
  function choice() {
    if (tasks.length === 0) {
      return <EmptyMessage />;
    } else {
      return <TaskList tasks={tasks} />;
    }
  }
  return (
    <div>
      {/* TODO: Conditionally render EmptyMessage or TaskList */}

      {choice()}
    </div>
  );
}

export default App;

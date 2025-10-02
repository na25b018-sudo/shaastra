import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="container">
        <button onClick={() => setCount((count) => count - 1)}>&lt;</button>
        <h1 className="count">{count}</h1>
        <button onClick={() => setCount((count) => count + 1)}>&gt;</button>
      </div>
    </>
  );
}

export default App;

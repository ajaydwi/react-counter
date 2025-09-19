import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  function clickHandler() {
    setCount((count) => count + 1);
  }

  return (
    <>
      <button onClick={clickHandler}>counter {count}</button>
    </>
  );
}

export default App;

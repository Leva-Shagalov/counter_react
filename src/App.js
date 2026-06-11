import { useEffect, useState } from "react";

function App() {
  const [value, setValue] = useState(0)
  const [action, setAction] = useState(1)

  useEffect(() => {
    const intervalId = setInterval(() => {
      if (action > 0){
        setValue((prevValue) => prevValue + 1)
      } else if (action < 0){
        setValue((prevValue) => prevValue - 1)
      }
  }, 1000);

  return () => {
    clearInterval(intervalId)
  }
  }, [value])

  return (
    <div>
      <button onClick={() => {setValue(value - 1); setAction(-1)}}>-</button>
      <span>{value}</span>
      <button onClick={() => {setValue(value + 1); setAction(1)}}>+</button>
    </div>
  );
}

export default App;

import { useContext } from "react";
import { CounterContexxt } from "../Contexts/CounterContext.tsx";

const Counter = () => {
  const context = useContext(CounterContexxt);
  if (!context) return null;

  const { number, setNumber } = context;

  return (
    <div>
      <h1>{number}</h1>
      <button onClick={() => setNumber(n => n + 1)}>+</button>
      <button onClick={() => setNumber(n => n - 1)}>-</button>
      <button onClick={() => setNumber(0)}>Reset</button>
    </div>
  );
};

export default Counter;
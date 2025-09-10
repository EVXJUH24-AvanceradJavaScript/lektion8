import { useCounter } from "./App";

export function Counter() {
  const counter = useCounter((state) => state.counter);
  const increment = useCounter((state) => state.increment);

  return (
    <>
      <div>{counter}</div>
      <button onClick={increment}>Increment</button>
    </>
  );
}

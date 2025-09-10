import { create } from "zustand";
import "./App.css";
import { Counter } from "./Counter";
import { ChatOption, Home, Notification } from "grommet-icons";
import {
  Anchor,
  Chart,
  DataChart,
  Footer,
  Grommet,
  Header,
  Main,
  Nav,
  Pagination,
} from "grommet";
import { Navbar } from "./components/Nav";
import { Hero } from "./components/Hero";
import { useState } from "react";

export const useCounter = create((set) => ({
  counter: 0,
  increment: () => {
    // Zustand klonar hela objektet automatiskt och mergar egenskaperna
    set((current) => ({ counter: current.counter + 1 }));
  },
}));

function App() {
  /*const { counter, increment } = useCounter((state) => ({
    counter: state.counter,
    increment: state.increment,
  }));*/
  const counter = useCounter((state) => state.counter);
  const increment = useCounter((state) => state.increment);
  const [page, setPage] = useState(0);

  let numbers = [];
  let totalNumbers = 1000000;
  for (let i = 0; i < totalNumbers; i++) {
    numbers.push(i);
  }

  return (
    <Grommet full>
      <>
        <Header fill="horizontal">
          <Navbar />
        </Header>

        <Main>
          <Hero />

          <Chart
            color={"graph-3"}
            type="bar"
            bounds={[
              [0, 4],
              [0, 10000],
            ]}
            values={[
              { value: [0, 8000], label: "Java", color: "lightcoral" },
              { value: [1, 9300], label: "HTML", color: "lightskyblue" },
              { value: [2, 6000], label: "C++", color: "lightgreen" },
              { value: [3, 4000], label: "Rust", color: "lightgray" },
            ]}
          />

          <DataChart
            data={[
              { language: "Java", amount: 8000 },
              { language: "HTML", amount: 9300 },
              { language: "C++", amount: 6000 },
              { language: "Rust", amount: 4000 },
            ]}
            chart={[
              {
                property: "language",
                type: "line",
                opacity: "medium",
                thickness: "xsmall",
              },
              {
                property: "amount",
                type: "point",
                point: "star",
                thickness: "medium",
              },
            ]}
            series={["language", "amount"]}
          />

          <ul>
            {numbers.slice(page * 30, page * 30 + 30).map((number) => (
              <li>{number}</li>
            ))}
          </ul>

          <Pagination
            numberItems={Math.ceil(totalNumbers / 30)}
            onChange={(event) => {
              setPage(event.page - 1);
            }}
          />
        </Main>

        <Footer></Footer>
        <div>{counter}</div>
        <button onClick={increment}>Increment</button>

        <Counter />
      </>
    </Grommet>
  );
}

export default App;

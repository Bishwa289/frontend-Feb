import React, { useState, useEffect } from 'react';
import Greeting from './Greeting';

export default function App() {

  const [name, setName] = useState("Smriti");
  const [color, setColor] = useState("Red");
  const [count, setCount] = useState(0);

  // Runs once when the component is mounted
  useEffect(() => {
    setTimeout(() => {
      setCount((count) => count + 1);
    }, 1000);
  });

  return (
    <div>
      <Greeting love={name} />

      <button onClick={() => setName("Bishwa")}>
        Change Name
      </button>

      <h2>Her favorite color is {color}</h2>

      <button onClick={() => setColor("Blue")}>
        Reveal Color
      </button>

      <h4>I love you Smriti {count} times</h4>

      <button onClick={() => setCount(count + 1)}>
        Click Me
      </button>
    </div>
  );
}
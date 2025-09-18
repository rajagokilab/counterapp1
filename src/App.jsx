import React, { useState, useCallback } from 'react';
import './App.css';

// Memoized Button Component
const IncrementButton = React.memo(({ increment }) => {
  console.log('Button re-rendered!');
  return <button onClick={increment}>Increment</button>;
});

function App() {
  const [count, setCount] = useState(0);
  const [otherState, setOtherState] = useState(0);

  // useCallback ensures the increment function is only recreated when count changes
  const increment = useCallback(() => {
    setCount(prevCount => prevCount + 1);
  }, []);

  const changeOtherState = () => {
    setOtherState(prevState => prevState + 1);
  };

  return (
    <div className="App">
      <h1>Counter App with Memoized Button</h1>
      <h2>Count: {count}</h2>

      <IncrementButton increment={increment} />

      <h3>Other State: {otherState}</h3>
      <button onClick={changeOtherState}>Change Other State</button>
    </div>
  );
}

export default App;

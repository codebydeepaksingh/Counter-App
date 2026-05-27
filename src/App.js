import { useState } from "react";
import './App.css';

function App() {
  // eslint-disable-next-line
  const [count, setCount] = useState(0);

  const increaseCount = () => {
    setCount(count + 1);
  };

  const decreaseCount = () => {
    if (count > 0){
      setCount(count - 1);
    }
  };

  const resetCount = () => {
    setCount(0);
  };

  return (
    <>
      <div className="counter-container">
        <div className="counter-card">
        <h1 className="text-danger">Counter App</h1>
        <h2>{count}</h2>
        <div className="btn-group">
          <button type="button" className="btn btn-warning" onClick={decreaseCount}>
            Count Decreases
          </button>
          <button type="button" className="btn btn-success ms-2 me-2" onClick={resetCount}>
            Reset Count
          </button>
          <button type="button" className="btn btn-primary" onClick={increaseCount}>
            Count Increases
          </button>
        </div>
        </div>
      </div>
    </>
  );
}

export default App;

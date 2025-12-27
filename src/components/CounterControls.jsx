import "./counter.css";
import { useState } from "react";

function CounterControls(props) {
    const [count, setCount] = useState(0)
  return (
    <div className="counter-controls">
      <button
        className="btn secondary"
        onClick={() => props.setCount(props.count - 1)}
      >
        −
      </button>

      <button
        className="btn primary"
        onClick={() => props.setCount(props.count + 1)}
      >
        +
      </button>
    </div>
  );
}

export default CounterControls;

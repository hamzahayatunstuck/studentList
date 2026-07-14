import React, { useState } from "react";

const SimpleCounter = ({ color = "inherit" }) => {
  const [count, setCount] = useState(0);

  return (
    <div style={{ color }}>
      <p>Count: {count}</p>
      <button type="button" onClick={() => setCount((c) => c + 1)}>
        Increment
      </button>
    </div>
  );
};

export default SimpleCounter;

import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  decrement,
  increment,
  incrementByAmount,
  reset,
} from "../store/counterSlice";

const ReduxConcept = () => {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <section className="concept">
      <h2>Redux Toolkit</h2>

      <div className="explain">
        <h3>What it is</h3>
        <p>
          A global store for state that many components can read and update.
          Redux Toolkit (RTK) is the modern, less-boilerplate way to write Redux.
        </p>

        <h3>Pieces in this app</h3>
        <ul>
          <li>
            <code>createSlice</code> — state + reducers + actions in one place (
            <code>store/counterSlice.js</code>)
          </li>
          <li>
            <code>configureStore</code> — creates the store (
            <code>store/index.js</code>)
          </li>
          <li>
            <code>Provider</code> — puts the store in React context (
            <code>main.jsx</code>)
          </li>
          <li>
            <code>useSelector</code> — read state
          </li>
          <li>
            <code>useDispatch</code> — send actions to update state
          </li>
        </ul>

        <h3>Flow</h3>
        <ol>
          <li>Click a button → <code>dispatch(increment())</code></li>
          <li>Slice reducer updates <code>state.counter.value</code></li>
          <li>Any component using <code>useSelector</code> re-renders</li>
        </ol>
      </div>

      <div className="demo">
        <h3>Demo — shared counter</h3>
        <p className="count-display">Count: {count}</p>
        <div className="btn-row">
          <button type="button" onClick={() => dispatch(decrement())}>
            −1
          </button>
          <button type="button" onClick={() => dispatch(increment())}>
            +1
          </button>
          <button type="button" onClick={() => dispatch(incrementByAmount(5))}>
            +5
          </button>
          <button type="button" onClick={() => dispatch(reset())}>
            Reset
          </button>
        </div>
        <SecondReader />
      </div>
    </section>
  );
};

/** Shows that another component sees the same store value */
function SecondReader() {
  const count = useSelector((state) => state.counter.value);
  return (
    <p className="muted">
      Another component reading the same store: <strong>{count}</strong>
    </p>
  );
}

export default ReduxConcept;

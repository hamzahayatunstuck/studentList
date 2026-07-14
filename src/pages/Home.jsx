import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <section className="concept">
      <h2>Learn by example</h2>
      <p>
        Open each page to see a short explanation and a working mini-demo.
      </p>
      <ul className="concept-links">
        <li>
          <Link to="/hoc">HOC</Link> — wrap a component to reuse behavior
        </li>
        <li>
          <Link to="/router">React Router</Link> — pages + URLs without reload
        </li>
        <li>
          <Link to="/redux">Redux Toolkit</Link> — shared global state
        </li>
      </ul>
    </section>
  );
};

export default Home;

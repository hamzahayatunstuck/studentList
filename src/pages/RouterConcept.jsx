import React from "react";
import { Link, Outlet, useParams, useLocation } from "react-router-dom";

const RouterConcept = () => {
  const location = useLocation();

  return (
    <section className="concept">
      <h2>react-router-dom</h2>

      <div className="explain">
        <h3>What it is</h3>
        <p>
          Client-side routing: the URL changes and React swaps pages{" "}
          <strong>without a full browser refresh</strong>.
        </p>

        <h3>Building blocks used here</h3>
        <ul>
          <li>
            <code>BrowserRouter</code> — enables routing (wired in{" "}
            <code>main.jsx</code>)
          </li>
          <li>
            <code>Routes</code> / <code>Route</code> — map paths to components
          </li>
          <li>
            <code>Link</code> / <code>NavLink</code> — navigate without reload
          </li>
          <li>
            <code>Outlet</code> — where nested child routes render
          </li>
          <li>
            <code>useParams</code> / <code>useLocation</code> — read URL data
          </li>
        </ul>

        <h3>In this demo</h3>
        <p>
          Nested routes under <code>/router</code>. Click a topic to see{" "}
          <code>useParams</code> update.
        </p>
      </div>

      <div className="demo">
        <h3>Demo — nested routes</h3>
        <p className="muted">
          Current path: <code>{location.pathname}</code>
        </p>
        <div className="chip-row">
          <Link to="/router">Overview</Link>
          <Link to="/router/params/alice">Params: alice</Link>
          <Link to="/router/params/bob">Params: bob</Link>
        </div>
        <div className="nested-panel">
          <Outlet />
        </div>
      </div>
    </section>
  );
};

export const RouterOverview = () => (
  <p>
    You are on the nested index route. Pick a name link above to load{" "}
    <code>/router/params/:name</code>.
  </p>
);

export const RouterParamsDemo = () => {
  const { name } = useParams();
  return (
    <p>
      <code>useParams()</code> says the name is: <strong>{name}</strong>
    </p>
  );
};

export default RouterConcept;

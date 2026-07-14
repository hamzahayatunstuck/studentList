import React from "react";
import withTitle from "../components/hoc/withTitle";
import SimpleCounter from "../components/hoc/SimpleCounter";

const TitledCounter = withTitle(SimpleCounter, "Enhanced Counter (via HOC)");

const HocConcept = () => {
  return (
    <section className="concept">
      <h2>Higher-Order Component (HOC)</h2>

      <div className="explain">
        <h3>What it is</h3>
        <p>
          An HOC is a <strong>function that takes a component and returns a new
          component</strong> with extra UI or logic. Pattern:{" "}
          <code>const Enhanced = hoc(Base)</code>.
        </p>

        <h3>Key rules</h3>
        <ul>
          <li>
            Pass the <em>component type</em> (<code>Counter</code>), not JSX (
            <code>&lt;Counter /&gt;</code>).
          </li>
          <li>The HOC must <em>return a component function</em>, not JSX.</li>
          <li>
            Spread props so the wrapped component still receives them:{" "}
            <code>&lt;Wrapped &#123;...props&#125; /&gt;</code>
          </li>
          <li>
            Create the enhanced component <em>outside</em> the render function
            so React does not remount it every time.
          </li>
        </ul>

        <h3>In this demo</h3>
        <p>
          <code>withTitle(SimpleCounter, &quot;...&quot;)</code> wraps the counter
          and adds a title above it.
        </p>
      </div>

      <div className="demo">
        <h3>Demo</h3>
        <TitledCounter color="crimson" />
        <p className="muted">Compare with the plain counter (no HOC):</p>
        <SimpleCounter />
      </div>
    </section>
  );
};

export default HocConcept;

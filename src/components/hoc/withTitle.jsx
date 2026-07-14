import React from "react";

/**
 * HOC = Higher-Order Component
 * A function that takes a Component and returns a new Component
 * with extra behavior / UI wrapped around it.
 */
const withTitle = (WrappedComponent, title) => {
  function ComponentWithTitle(props) {
    return (
      <div className="hoc-box">
        <h3 className="hoc-title">{title}</h3>
        <WrappedComponent {...props} />
      </div>
    );
  }

  ComponentWithTitle.displayName = `withTitle(${WrappedComponent.displayName || WrappedComponent.name || "Component"})`;

  return ComponentWithTitle;
};

export default withTitle;

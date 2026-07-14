import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>React Concepts</h1>
        <p>Small demos for Router, HOC, and Redux Toolkit</p>
        <nav className="app-nav">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/hoc">HOC</NavLink>
          <NavLink to="/router">React Router</NavLink>
          <NavLink to="/redux">Redux Toolkit</NavLink>
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;

import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import HocConcept from "./pages/HocConcept";
import RouterConcept, {
  RouterOverview,
  RouterParamsDemo,
} from "./pages/RouterConcept";
import ReduxConcept from "./pages/ReduxConcept";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="hoc" element={<HocConcept />} />
        <Route path="router" element={<RouterConcept />}>
          <Route index element={<RouterOverview />} />
          <Route path="params/:name" element={<RouterParamsDemo />} />
        </Route>
        <Route path="redux" element={<ReduxConcept />} />
      </Route>
    </Routes>
  );
}

export default App;

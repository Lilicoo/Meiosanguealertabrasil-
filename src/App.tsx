/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Universe from "./pages/Universe";
import NPCs from "./pages/NPCs";
import Rules from "./pages/Rules";
import Join from "./pages/Join";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="universo" element={<Universe />} />
          <Route path="npcs" element={<NPCs />} />
          <Route path="regras" element={<Rules />} />
          <Route path="participar" element={<Join />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

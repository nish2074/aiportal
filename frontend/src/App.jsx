import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import ResumeHome from "./modules/resume-builder/pages/ResumeHome";
import ResumeBuilder from "./modules/resume-builder/pages/ResumeBuilder";

function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<ResumeHome />} />

        <Route path="/builder" element={<ResumeBuilder />} />

      </Routes>

    </BrowserRouter>
  );

}

export default App;
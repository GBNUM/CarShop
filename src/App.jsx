import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import { Sidebar } from "./components/Sidebar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HomePage } from "./page/HomePage";
function App() {

  return (
    <>
      <div style={{ display: "flex", height: "100vh" }}>
        <Sidebar />
        <main style={{ flex: 1, background: "#141414" }}>
          
          <Router>
            <Routes>
              <Route path="/" element={<HomePage />} />
            </Routes>
          </Router>
        </main>
      </div>
    </>
  );
}

export default App;

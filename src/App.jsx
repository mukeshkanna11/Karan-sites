// src/App.jsx
import React from "react";
import Portfolio from "./components/Portfolio"; // ✅ Make sure Portfolio.jsx has: export default Portfolio;

function App() {
  return (
    <div className="min-h-screen text-gray-900 bg-gray-50">
      <Portfolio />
    </div>
  );
}

export default App;

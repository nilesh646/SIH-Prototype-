import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Akinator from "./pages/Akinator";
import Disease from "./pages/Disease";
import Hospital from "./pages/Hospital";
import Ambulance from "./pages/Ambulance";

/**
 * App - holds theme and language at top-level
 */
function App() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [lang, setLang] = useState(localStorage.getItem("lang") || "en");

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("lang", lang);
  }, [lang]);

  return (
    <Router>
      <div className={`app-root ${theme === "dark" ? "theme-dark" : ""}`}>
        <Navbar theme={theme} setTheme={setTheme} lang={lang} setLang={setLang} />
        <main className="app-container">
          <Routes>
            <Route path="/" element={<Akinator theme={theme} lang={lang} />} />
            <Route path="/disease" element={<Disease lang={lang} />} />
            <Route path="/hospital" element={<Hospital lang={lang} />} />
            <Route path="/ambulance" element={<Ambulance lang={lang} />} />
          </Routes>
        </main>
        <footer className="footer">© Health Akinator — SIH 2025 Demo</footer>
      </div>
    </Router>
  );
}

export default App;

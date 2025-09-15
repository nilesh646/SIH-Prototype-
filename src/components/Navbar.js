import React from "react";

import { Link, useLocation } from "react-router-dom";


import { Moon, Sun } from "lucide-react";
export default function Navbar({ theme, setTheme, lang, setLang }) {

  const loc = useLocation();

  return (

    <nav className="nav">

      <div className="nav-left">
        <Link to="/" className="brand">🧙‍♂️ Health Akinator</Link>
        <Link to="/" className={loc.pathname === "/" ? "active" : ""}>Chat</Link>
        <Link to="/disease" className={loc.pathname === "/disease" ? "active" : ""}>Know</Link>
        <Link to="/hospital" className={loc.pathname === "/hospital" ? "active" : ""}>Hospital</Link>
        <Link to="/ambulance" className={loc.pathname === "/ambulance" ? "active" : ""}>Ambulance</Link>
      </div>

      <div className="nav-right">
        <div className="control">
          <select value={lang} onChange={(e) => setLang(e.target.value)} className="langbutton">
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
          </select>

        </div>

        <div className="control">
          <button className="theme-btn"

 onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun size={16}/> : <Moon size={16}/>}
          </button>
        </div>

      </div>
    </nav>
  );
}
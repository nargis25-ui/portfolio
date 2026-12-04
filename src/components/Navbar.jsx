import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";

const links = [
  ["Home", "/"], ["About", "/about"], ["Skills", "/skills"],
  ["Projects", "/projects"], ["Experience", "/experience"], ["Contact", "/contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <Link className="brand" to="/" onClick={close} aria-label="Nargis home">
          nargis<span>.</span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
        >
          <span>{open ? "×" : "☰"}</span>
        </button>
        <div id="primary-navigation" className={`nav-links ${open ? "nav-open" : ""}`}>
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              onClick={close}
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              {label}
            </NavLink>
          ))}
          <Link className="nav-cta" to="/contact" onClick={close}>Let's talk <span>↗</span></Link>
        </div>
      </nav>
    </header>
  );
}

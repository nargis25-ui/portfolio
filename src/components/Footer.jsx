import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <Link className="brand" to="/">nargis<span>.</span></Link>
          <p className="footer-note">Learning, building, and growing one project at a time.</p>
        </div>
        <p className="muted">© {new Date().getFullYear()} Nargis. Built with React.</p>
        <a className="back-top" href="#main-content">Back to top ↑</a>
      </div>
    </footer>
  );
}

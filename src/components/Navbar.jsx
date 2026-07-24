import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/modes", label: "Travel Modes" },
  { to: "/fare-estimator", label: "Fare Estimator" },
  { to: "/compare", label: "Compare Journeys" },
  { to: "/live", label: "Live Updates" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/sustainability", label: "Sustainability" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <div className="container nav__inner">
        <NavLink to="/" className="nav__brand" onClick={() => setOpen(false)}>
          <span className="nav__brand-dot" aria-hidden="true" />
          St Mary's <span>Urban Mobility Hub</span>
        </NavLink>

        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav__links ${open ? "nav__links--open" : ""}`}>
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                "nav__link" + (isActive ? " nav__link--active" : "")
              }
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

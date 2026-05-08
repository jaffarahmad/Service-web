// src/components/Navbar.js
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, FileText, Home, Briefcase, Search, Phone } from "lucide-react";
import "./Navbar.css";

const navLinks = [
  { path: "/", label: "Home", icon: Home },
  { path: "/services", label: "Services", icon: Briefcase },
  { path: "/visa/apply", label: "Visa Apply", icon: FileText },
  { path: "/iqama/apply", label: "Iqama Apply", icon: FileText },
  { path: "/track", label: "Track", icon: Search },
  { path: "/contact", label: "Contact", icon: Phone },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-inner">
        {/* Logo */}
        <Link to="/" className="nav-logo">
          <div className="logo-emblem">
            <span className="logo-star">✦</span>
          </div>
          <div className="logo-text">
            <span className="logo-main">KSA Visa</span>
            <span className="logo-sub">Saudi Arabia Services</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className="nav-links">
          {navLinks.map(({ path, label, icon: Icon }) => (
            <li key={path}>
              <Link
                to={path}
                className={`nav-link ${pathname === path ? "active" : ""}`}
              >
                <Icon size={16} style={{ marginRight: '6px' }} />
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link to="/visa/apply" className="btn btn-gold nav-cta">
          Apply Now
        </Link>

        {/* Mobile toggle */}
        <button className="nav-toggle" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${open ? "open" : ""}`}>
        {navLinks.map(({ path, label, icon: Icon }) => (
          <Link
            key={path}
            to={path}
            className={`mobile-link ${pathname === path ? "active" : ""}`}
          >
            <Icon size={18} />
            {label}
          </Link>
        ))}
        <Link to="/visa/apply" className="btn btn-gold" style={{ margin: "1rem 1.5rem" }}>
          Apply Now
        </Link>
      </div>
    </nav>
  );
}

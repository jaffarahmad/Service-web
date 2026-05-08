// src/components/Footer.js
import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Globe } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-emblem">
                <span className="logo-star">✦</span>
              </div>
              <div>
                <div className="logo-main">KSA Visa</div>
                <div className="logo-sub">Saudi Arabia Services</div>
              </div>
            </div>
            <p className="footer-tagline">
              Your trusted partner for Saudi Arabia visa and Iqama services.
              Fast, reliable, professional.
            </p>
            <div className="footer-lang">
              <Globe size={14} /> English | العربية
            </div>
          </div>

          {/* Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Visa Services</h4>
            <ul className="footer-links">
              <li><Link to="/visa/apply">Tourist Visa</Link></li>
              <li><Link to="/visa/apply">Business Visa</Link></li>
              <li><Link to="/visa/apply">Work Visa</Link></li>
              <li><Link to="/visa/apply">Umrah Visa</Link></li>
              <li><Link to="/visa/apply">Family Visit Visa</Link></li>
              <li><Link to="/visa/apply">Transit Visa</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Iqama Services</h4>
            <ul className="footer-links">
              <li><Link to="/iqama/apply">New Iqama</Link></li>
              <li><Link to="/iqama/apply">Iqama Renewal</Link></li>
              <li><Link to="/iqama/apply">Kafala Transfer</Link></li>
              <li><Link to="/iqama/apply">Exit Re-Entry Visa</Link></li>
              <li><Link to="/iqama/apply">Final Exit</Link></li>
              <li><Link to="/iqama/apply">Dependent Iqama</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4 className="footer-col-title">Contact</h4>
            <div className="footer-contact">
              <div className="fc-item">
                <Phone size={15} color="var(--gold)" />
                <span>+966 53 658 4148</span>
              </div>
              <div className="fc-item">
                <Mail size={15} color="var(--gold)" />
                <span>ah1207539@gmail.com</span>
              </div>
              <div className="fc-item">
                <MapPin size={15} color="var(--gold)" />
                <span>Jeddah, Saudi Arabia</span>
              </div>
            </div>
            <Link to="/track" className="btn btn-outline footer-track-btn">
              Track Application
            </Link>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} KSA Visa Services. All rights reserved.</span>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

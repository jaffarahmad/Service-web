// src/pages/Services.js
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle, Briefcase, ArrowLeft } from "lucide-react";
import "./Services.css";

const visaServices = [
  {
    type: "Tourist", emoji: "🛂", days: "5 Business Days",
    desc: "Explore the rich culture, heritage sites, and modern cities of Saudi Arabia.",
    includes: ["Single/Multiple Entry", "90-day validity", "Online processing", "Hotel bookings assist"],
  },
  {
    type: "Business", emoji: "💼", days: "7 Business Days",
    desc: "For entrepreneurs, investors, and professionals conducting business in KSA.",
    includes: ["Multiple entry options", "1-year validity", "Priority processing", "Meeting documentation"],
  },
  {
    type: "Work", emoji: "🏗️", days: "14 Business Days",
    desc: "Complete work visa facilitation including employer sponsorship coordination.",
    includes: ["2-year validity", "Iqama linkage", "Job offer verification", "Attestation service"],
  },
  {
    type: "Family Visit", emoji: "👨‍👩‍👧", days: "7 Business Days",
    desc: "Visit family members residing in Saudi Arabia.",
    includes: ["90-day stay", "Sponsor letter assist", "Quick processing", "Extension support"],
  },
  {
    type: "Umrah", emoji: "🕌", days: "2–3 Business Days",
    desc: "Perform Umrah with our specially expedited visa processing service.",
    includes: ["30-day validity", "Priority approval", "Hotel packages", "Group applications"],
  },
  {
    type: "Transit", emoji: "✈️", days: "1–2 Business Days",
    desc: "Short transit visas for passengers connecting through Saudi airports.",
    includes: ["72-hour stay", "Airport coverage", "Fastest processing", "Any nationality"],
  },
];

const iqamaServices = [
  {
    type: "New Registration", emoji: "🆕", days: "21 days",
    desc: "Full Iqama registration for new expatriate workers in Saudi Arabia.",
  },
  {
    type: "Iqama Renewal", emoji: "🔄", days: "7 days",
    desc: "Annual Iqama renewal handled completely by our team.",
  },
  {
    type: "Kafala Transfer", emoji: "🔁", days: "14 days",
    desc: "Transfer your sponsorship (kafala) to a new employer smoothly.",
  },
  {
    type: "Exit Re-Entry", emoji: "🛫", days: "3 days",
    desc: "Single and multiple exit re-entry visas for Iqama holders.",
  },
  {
    type: "Final Exit", emoji: "🏠", days: "5 days",
    desc: "Complete final exit processing when leaving Saudi Arabia permanently.",
  },
  {
    type: "Dependent Iqama", emoji: "👨‍👩‍👦", days: "14 days",
    desc: "Iqama registration for family dependents of expatriate workers.",
  },
];

export default function Services() {
  const navigate = useNavigate();

  return (
    <div style={{ paddingTop: "76px" }}>
      <div className="page-header">
        <div className="pattern-overlay" />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <button onClick={() => navigate(-1)} className="header-back-link">
            <ArrowLeft size={18} /> Back
          </button>
          <span className="section-tag"><Briefcase size={13} /> Our Services</span>
          <h1>Our <span className="gold-text">Services</span></h1>
          <div className="gold-divider" />
          <p style={{ color: "var(--text-muted)", marginTop: "0.5rem", maxWidth: 600, margin: "0.75rem auto 0" }}>
            Complete Saudi visa and residency services under one roof.
          </p>
        </div>
      </div>

      {/* Visa Services */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">🛂 Visa Services</span>
            <h2>Saudi <span className="gold-text">Visa Types</span></h2>
            <div className="gold-divider" />
          </div>
          <div className="services-detail-grid">
            {visaServices.map(({ type, emoji, days, desc, includes }) => (
              <div key={type} className="service-detail-card">
                <div className="sdc-header">
                  <span className="sdc-emoji">{emoji}</span>
                  <div>
                    <h3 className="sdc-title">{type}</h3>
                    <div className="sdc-meta">
                      <span className="sdc-days">{days}</span>
                    </div>
                  </div>
                </div>
                <p className="sdc-desc">{desc}</p>
                {includes && (
                  <ul className="sdc-includes">
                    {includes.map((item) => (
                      <li key={item}><CheckCircle size={12} color="#00ae64" />{item}</li>
                    ))}
                  </ul>
                )}
                <Link to="/visa/apply" className="btn btn-outline sdc-btn">
                  Apply Now <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Iqama Services */}
      <section className="section" style={{ background: "var(--dark-2)" }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">🪪 Iqama Services</span>
            <h2>Residency <span className="gold-text">Management</span></h2>
            <div className="gold-divider" />
          </div>
          <div className="services-detail-grid">
            {iqamaServices.map(({ type, emoji, days, desc }) => (
              <div key={type} className="service-detail-card">
                <div className="sdc-header">
                  <span className="sdc-emoji">{emoji}</span>
                  <div>
                    <h3 className="sdc-title">{type}</h3>
                    <div className="sdc-meta">
                      <span className="sdc-days">{days}</span>
                    </div>
                  </div>
                </div>
                <p className="sdc-desc">{desc}</p>
                <Link to="/iqama/apply" className="btn btn-outline sdc-btn">
                  Apply Now <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

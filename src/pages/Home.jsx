// src/pages/Home.js
import React from "react";
import { Link } from "react-router-dom";
import {
  FileText, Shield, Clock, Star, Users, CheckCircle,
  ArrowRight, Phone, Globe, Award
} from "lucide-react";
import "./Home.css";

const services = [
  { icon: "🛂", title: "Tourist Visa", desc: "Explore Saudi Arabia's wonders with our fast tourist visa processing.", path: "/visa/apply" },
  { icon: "💼", title: "Business Visa", desc: "Single & multiple-entry business visas for professionals.", path: "/visa/apply" },
  { icon: "🕌", title: "Umrah Visa", desc: "Special Umrah packages with priority processing in 2-3 days.", path: "/visa/apply" },
  { icon: "🪪", title: "Iqama Registration", desc: "Complete new Iqama registration for expatriates in Saudi Arabia.", path: "/iqama/apply" },
  { icon: "🔄", title: "Iqama Renewal", desc: "Quick and hassle-free Iqama renewal service.", path: "/iqama/apply" },
  { icon: "✈️", title: "Exit Re-Entry", desc: "Exit and re-entry visas processed efficiently.", path: "/iqama/apply" },
];

const stats = [
  { value: "15,000+", label: "Applications Processed" },
  { value: "98%", label: "Approval Rate" },
  { value: "24/7", label: "Customer Support" },
  { value: "10+", label: "Years Experience" },
];

const whyUs = [
  { icon: Shield, title: "100% Secure", desc: "Your documents are handled with maximum security and confidentiality." },
  { icon: Clock, title: "Fast Processing", desc: "We guarantee the fastest turnaround time in the industry." },
  { icon: Star, title: "Expert Team", desc: "Certified immigration experts with years of Saudi visa experience." },
  { icon: Users, title: "Dedicated Support", desc: "Dedicated case manager assigned to every application." },
];

const process = [
  { step: "01", title: "Fill Application", desc: "Complete our online form with your personal and travel details." },
  { step: "02", title: "Upload Documents", desc: "Submit required documents securely through our portal." },
  { step: "03", title: "Expert Review", desc: "Our team reviews and submits your application to authorities." },
  { step: "04", title: "Receive Visa", desc: "Get your approved visa delivered digitally or by courier." },
];

export default function Home() {
  return (
    <div className="home">
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-pattern" />
          <div className="hero-glow" />
        </div>
        <div className="container hero-content">
          <div className="hero-badge animate-fadeup">
            <Globe size={14} /> Official Saudi Visa & Iqama Services
          </div>
          <h1 className="hero-title animate-fadeup delay-1">
            Your Gateway to <br />
            <span className="gold-text">Saudi Arabia</span>
          </h1>
          <p className="hero-desc animate-fadeup delay-2">
            Professional visa processing, Iqama registration, and residency services.
            Fast, reliable, and trusted by thousands across the globe.
          </p>
          <div className="hero-actions animate-fadeup delay-3">
            <Link to="/visa/apply" className="btn btn-gold">
              Apply for Visa <ArrowRight size={18} />
            </Link>
            <Link to="/iqama/apply" className="btn btn-outline">
              Iqama Services
            </Link>
          </div>
          <div className="hero-trust animate-fadeup delay-4">
            {["Trusted Service", "Govt Registered", "ISO Certified"].map((t) => (
              <span key={t} className="trust-item">
                <CheckCircle size={14} color="#00ae64" /> {t}
              </span>
            ))}
          </div>
        </div>

        {/* Flag accent */}
        <div className="saudi-flag-bar">
          <div className="flag-green">
            <span className="shahada-text">المملكة العربية السعودية</span>
          </div>
          <div className="flag-gold" />
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────── */}
      <section className="stats-bar">
        <div className="container stats-grid">
          {stats.map(({ value, label }) => (
            <div key={label} className="stat-item">
              <span className="stat-value">{value}</span>
              <span className="stat-label">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Services ──────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag"><Star size={12} /> Our Services</span>
            <h2>Complete <span className="gold-text">Visa & Iqama</span> Solutions</h2>
            <div className="gold-divider" />
            <p className="section-desc">
              From tourist visas to full Iqama management — we handle everything so you don't have to.
            </p>
          </div>
          <div className="services-grid">
            {services.map(({ icon, title, desc, path }) => (
              <Link to={path} key={title} className="service-card">
                <div className="service-icon">{icon}</div>
                <h3 className="service-title">{title}</h3>
                <p className="service-desc">{desc}</p>
                <span className="service-cta">Apply Now <ArrowRight size={14} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Us ────────────────────────────────────────── */}
      <section className="section why-section">
        <div className="container">
          <div className="why-inner">
            <div className="why-left">
              <span className="section-tag"><Award size={12} /> Why Choose Us</span>
              <h2>Saudi Arabia's Most <span className="gold-text">Trusted</span> Visa Partner</h2>
              <div className="gold-divider" style={{ margin: "1rem 0" }} />
              <p style={{ color: "var(--text-muted)", marginBottom: "2rem", lineHeight: 1.8 }}>
                We have been at the forefront of Saudi immigration services for over 10 years.
                Our expert team ensures a seamless, stress-free experience from application to approval.
              </p>
              <Link to="/services" className="btn btn-gold">
                Explore All Services <ArrowRight size={18} />
              </Link>
            </div>
            <div className="why-cards">
              {whyUs.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="why-card">
                  <div className="why-icon"><Icon size={22} /></div>
                  <div>
                    <h4 className="why-title">{title}</h4>
                    <p className="why-desc">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Process ───────────────────────────────────────── */}
      <section className="section process-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag"><CheckCircle size={12} /> How It Works</span>
            <h2>Apply in <span className="gold-text">4 Simple Steps</span></h2>
            <div className="gold-divider" />
          </div>
          <div className="process-grid">
            {process.map(({ step, title, desc }, i) => (
              <div key={step} className="process-card">
                <div className="process-step">{step}</div>
                {i < process.length - 1 && <div className="process-line" />}
                <h4 className="process-title">{title}</h4>
                <p className="process-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────────────── */}
      <section className="cta-banner">
        <div className="container cta-inner">
          <div>
            <h2>Ready to Start Your <span className="gold-text">Saudi Journey?</span></h2>
            <p style={{ color: "var(--text-muted)", marginTop: "0.5rem" }}>
              Apply online in minutes. Expert guidance at every step.
            </p>
          </div>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link to="/visa/apply" className="btn btn-gold">
              Apply for Visa <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="btn btn-outline">
              <Phone size={16} /> Talk to Expert
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

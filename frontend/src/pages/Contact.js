// src/pages/Contact.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import axios from "axios";
import { Phone, Mail, MapPin, Clock, MessageSquare, CheckCircle, ArrowLeft } from "lucide-react";
import "./Contact.css";

const contactInfo = [
  { icon: Phone, label: "Phone", value: "+966 53 658 4148", sub: "Available 24/7" },
  { icon: Mail, label: "Email", value: "ah1207539@gmail.com", sub: "Quick response" },
  { icon: MapPin, label: "Office", value: "Jeddah, Saudi Arabia", sub: "Main Office" },
  { icon: Clock, label: "Hours", value: "24/7 Service", sub: "Online & Support" },
];

export default function Contact() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [ticketId, setTicketId] = useState("");

  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await axios.post("/api/contact", data);
      if (res.data.success) {
        setTicketId(res.data.ticketId);
        setSent(true);
        toast.success("Message sent successfully!");
        reset();
      }
    } catch (err) {
      const errs = err.response?.data?.errors;
      if (errs) errs.forEach((e) => toast.error(e.msg));
      else toast.error("Failed to send. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ paddingTop: "76px" }}>
      <div className="page-header">
        <div className="pattern-overlay" />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <button onClick={() => navigate(-1)} className="header-back-link">
            <ArrowLeft size={18} /> Back
          </button>
          <span className="section-tag"><MessageSquare size={13} /> Get In Touch</span>
          <h1>Contact <span className="gold-text">Our Team</span></h1>
          <div className="gold-divider" />
          <p style={{ color: "var(--text-muted)", marginTop: "0.5rem" }}>
            Our immigration experts are ready to assist you.
          </p>
        </div>
      </div>

      <div className="container contact-layout" style={{ padding: "3rem 1.5rem" }}>
        {/* Info */}
        <div className="contact-info">
          <h2 className="gold-text" style={{ marginBottom: "1.5rem" }}>We're Here to Help</h2>
          <p style={{ color: "var(--text-muted)", marginBottom: "2rem", lineHeight: 1.8 }}>
            Whether you need help with a visa application, Iqama renewal, or have a general inquiry — our team of experts is ready to assist you every step of the way.
          </p>

          <div className="contact-cards">
            {contactInfo.map(({ icon: Icon, label, value, sub }) => (
              <div key={label} className="contact-card">
                <div className="contact-icon"><Icon size={20} /></div>
                <div>
                  <div className="contact-label">{label}</div>
                  <div className="contact-value">{value}</div>
                  <div className="contact-sub">{sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="whatsapp-btn">
            <a href="https://wa.me/966536584148" className="btn btn-green" target="_blank" rel="noreferrer">
              💬 WhatsApp Us
            </a>
          </div>
        </div>

        {/* Form */}
        {sent ? (
          <div className="contact-success">
            <CheckCircle size={50} color="#00ae64" />
            <h3>Message Received!</h3>
            <p>Our team will contact you within 24 hours.</p>
            <div className="app-id-box" style={{ fontSize: "1rem", padding: "0.75rem 1.5rem" }}>{ticketId}</div>
            <button className="btn btn-outline" onClick={() => setSent(false)}>Send Another</button>
          </div>
        ) : (
          <form className="app-form contact-form" onSubmit={handleSubmit(onSubmit)}>
            <div className="form-section-title">Send a Message</div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Your Name *</label>
                <input className="form-input" placeholder="Full name" {...register("name", { required: "Name is required" })} />
                {errors.name && <span className="form-error">{errors.name.message}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Email *</label>
                <input type="email" className="form-input" placeholder="you@email.com" {...register("email", { required: "Email required", pattern: { value: /^\S+@\S+$/, message: "Invalid email" } })} />
                {errors.email && <span className="form-error">{errors.email.message}</span>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input className="form-input" placeholder="+966 or +92..." {...register("phone")} />
            </div>

            <div className="form-group">
              <label className="form-label">Subject *</label>
              <select className="form-select" {...register("subject", { required: "Please select subject" })}>
                <option value="">-- Select Subject --</option>
                <option>Visa Application Inquiry</option>
                <option>Iqama Services</option>
                <option>Track Application</option>
                <option>Document Requirements</option>
                <option>General Inquiry</option>
              </select>
              {errors.subject && <span className="form-error">{errors.subject.message}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Message *</label>
              <textarea
                className="form-textarea"
                rows={5}
                placeholder="Describe your query in detail..."
                {...register("message", { required: "Message is required", minLength: { value: 10, message: "Message must be at least 10 characters" } })}
              />
              {errors.message && <span className="form-error">{errors.message.message}</span>}
            </div>

            <button type="submit" className="btn btn-gold submit-btn" disabled={loading}>
              {loading ? <><span className="spinner" /> Sending...</> : "Send Message"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

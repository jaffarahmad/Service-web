// src/pages/VisaApply.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import axios from "axios";
import { FileText, CheckCircle, AlertCircle, ArrowLeft } from "lucide-react";
import "./Form.css";

const VISA_TYPES = {
  tourist: { name: "Tourist Visa", days: 5, duration: "90 days" },
  business: { name: "Business Visa", days: 7, duration: "1 Year Multiple" },
  work: { name: "Work Visa", days: 14, duration: "2 Years" },
  family: { name: "Family Visit", days: 7, duration: "90 days" },
  umrah: { name: "Umrah Visa", days: 3, duration: "30 days" },
  transit: { name: "Transit Visa", days: 2, duration: "72 hours" },
};

export default function VisaApply() {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);

  const { register, handleSubmit, watch, formState: { errors }, reset } = useForm();

  const visaType = watch("visaType");

  useEffect(() => {
    setSelectedType(visaType || "");
  }, [visaType]);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await axios.post("/api/visa/apply", data);
      if (res.data.success) {
        setSuccess(res.data.data);
        toast.success("Visa application submitted successfully!");
        reset();
      }
    } catch (err) {
      const errors = err.response?.data?.errors;
      if (errors) {
        errors.forEach((e) => toast.error(e.msg));
      } else {
        toast.error(err.response?.data?.error || "Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div style={{ paddingTop: "76px" }}>
        <div className="page-header">
          <div className="container">
            <h1>Application <span className="gold-text">Submitted!</span></h1>
          </div>
        </div>
        <div className="container" style={{ padding: "3rem 1.5rem" }}>
          <div className="success-card">
            <div className="success-icon"><CheckCircle size={60} color="#00ae64" /></div>
            <h2>Your visa application has been received</h2>
            <p className="success-subtitle">Save your Application ID for tracking</p>
            <div className="app-id-box">{success.applicationId}</div>
            <div className="success-details">
              <div className="success-detail">
                <span className="sd-label">Status</span>
                <span className="badge badge-review">{success.status}</span>
              </div>
              <div className="success-detail">
                <span className="sd-label">Processing Time</span>
                <span className="sd-value">{success.processingDays} Business Days</span>
              </div>
            </div>
            <button className="btn btn-gold" onClick={() => setSuccess(null)} style={{ marginTop: "2rem" }}>
              Submit Another Application
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: "76px" }}>
      {/* Header */}
      <div className="page-header">
        <div className="pattern-overlay" />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <button onClick={() => navigate(-1)} className="header-back-link">
            <ArrowLeft size={18} /> Back
          </button>
          <span className="section-tag"><FileText size={13} /> Visa Application</span>
          <h1>Apply for <span className="gold-text">Saudi Visa</span></h1>
          <div className="gold-divider" />
          <p style={{ color: "var(--text-muted)", marginTop: "0.5rem" }}>
            Complete the form below. Applications are typically processed within 2–14 business days.
          </p>
        </div>
      </div>

      <div className="container form-page-layout section">
        {/* Sidebar info */}
        <aside className="form-sidebar">
          <div className="sidebar-card">
            <h3 className="gold-text">Visa Types</h3>
            <div className="gold-divider" style={{ margin: "0.75rem 0" }} />
            {Object.entries(VISA_TYPES).map(([key, { name, days, duration }]) => (
              <div
                key={key}
                className={`visa-type-item ${selectedType === key ? "selected" : ""}`}
              >
                <div className="vt-name">{name}</div>
                <div className="vt-meta">
                  <span>{days} days</span>
                </div>
                <div className="vt-duration">Duration: {duration}</div>
              </div>
            ))}
          </div>
          <div className="sidebar-card help-card">
            <AlertCircle size={18} color="var(--gold)" />
            <h4>Documents Required</h4>
            <ul className="doc-list">
              <li>Valid passport (6+ months)</li>
              <li>Passport-size photograph</li>
              <li>Travel itinerary / Booking</li>
              <li>Bank statement (3 months)</li>
              <li>Travel insurance</li>
            </ul>
          </div>
        </aside>

        {/* Form */}
        <form className="app-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-section-title">Personal Information</div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input
                className="form-input"
                placeholder="As on passport"
                {...register("fullName", { required: "Full name is required" })}
              />
              {errors.fullName && <span className="form-error">{errors.fullName.message}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Date of Birth *</label>
              <input type="date" className="form-input" {...register("dateOfBirth", { required: "Date of birth required" })} />
              {errors.dateOfBirth && <span className="form-error">{errors.dateOfBirth.message}</span>}
            </div>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Nationality *</label>
              <input className="form-input" placeholder="e.g. Pakistani" {...register("nationality", { required: "Nationality is required" })} />
              {errors.nationality && <span className="form-error">{errors.nationality.message}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Passport Number *</label>
              <input className="form-input" placeholder="e.g. AA1234567" {...register("passportNumber", { required: "Passport number required" })} />
              {errors.passportNumber && <span className="form-error">{errors.passportNumber.message}</span>}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Passport Expiry Date *</label>
            <input type="date" className="form-input" {...register("passportExpiry", { required: "Passport expiry required" })} />
            {errors.passportExpiry && <span className="form-error">{errors.passportExpiry.message}</span>}
          </div>

          <div className="form-section-title" style={{ marginTop: "1.5rem" }}>Contact & Visa Details</div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <input type="email" className="form-input" placeholder="you@example.com" {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+$/, message: "Invalid email" } })} />
              {errors.email && <span className="form-error">{errors.email.message}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number *</label>
              <input className="form-input" placeholder="+966 53 000 0000" {...register("phone", { required: "Phone is required" })} />
              {errors.phone && <span className="form-error">{errors.phone.message}</span>}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Visa Type *</label>
            <select className="form-select" {...register("visaType", { required: "Please select a visa type" })}>
              <option value="">-- Select Visa Type --</option>
              {Object.entries(VISA_TYPES).map(([key, { name }]) => (
                <option key={key} value={key}>{name}</option>
              ))}
            </select>
            {errors.visaType && <span className="form-error">{errors.visaType.message}</span>}
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Intended Travel Date *</label>
              <input type="date" className="form-input" {...register("travelDate", { required: "Travel date required" })} />
              {errors.travelDate && <span className="form-error">{errors.travelDate.message}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Purpose of Visit *</label>
              <input className="form-input" placeholder="e.g. Tourism, Business meeting" {...register("purposeOfVisit", { required: "Purpose is required" })} />
              {errors.purposeOfVisit && <span className="form-error">{errors.purposeOfVisit.message}</span>}
            </div>
          </div>

          {selectedType && VISA_TYPES[selectedType] && (
            <div className="fee-summary">
              <span>Selected: <strong>{VISA_TYPES[selectedType].name}</strong></span>
            </div>
          )}

          <button type="submit" className="btn btn-gold submit-btn" disabled={loading}>
            {loading ? <><span className="spinner" /> Processing...</> : "Submit Application"}
          </button>
        </form>
      </div>
    </div>
  );
}

// src/pages/IqamaApply.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import axios from "axios";
import { CreditCard, CheckCircle, AlertCircle, ArrowLeft } from "lucide-react";
import "./Form.css";

const SERVICES = {
  new: { name: "New Iqama", days: 21 },
  renewal: { name: "Iqama Renewal", days: 7 },
  transfer: { name: "Kafala Transfer", days: 14 },
  exit_reentry: { name: "Exit Re-Entry", days: 3 },
  final_exit: { name: "Final Exit", days: 5 },
  dependent: { name: "Dependent Iqama", days: 14 },
};

const SAUDI_CITIES = ["Riyadh", "Jeddah", "Mecca", "Medina", "Dammam", "Khobar", "Dhahran", "Tabuk", "Abha", "Other"];

export default function IqamaApply() {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);

  const { register, handleSubmit, setValue, formState: { errors }, reset, watch } = useForm();
  const serviceType = watch("serviceType");

  const selectService = (key) => {
    setSelectedService(key);
    setValue("serviceType", key);
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await axios.post("/api/iqama/apply", data);
      if (res.data.success) {
        setSuccess(res.data.data);
        toast.success("Iqama application submitted!");
        reset();
        setSelectedService("");
      }
    } catch (err) {
      const errs = err.response?.data?.errors;
      if (errs) errs.forEach((e) => toast.error(e.msg));
      else toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div style={{ paddingTop: "76px" }}>
        <div className="page-header">
          <div className="container"><h1>Application <span className="gold-text">Submitted!</span></h1></div>
        </div>
        <div className="container" style={{ padding: "3rem 1.5rem" }}>
          <div className="success-card">
            <div className="success-icon"><CheckCircle size={60} color="#00ae64" /></div>
            <h2>Iqama application received</h2>
            <p className="success-subtitle">Reference this ID for tracking your application</p>
            <div className="app-id-box">{success.applicationId}</div>
            <div className="success-details">
              <div className="success-detail">
                <span className="sd-label">Status</span>
                <span className="badge badge-pending">{success.status}</span>
              </div>
              <div className="success-detail">
                <span className="sd-label">Processing Time</span>
                <span className="sd-value">{success.processingDays} Business Days</span>
              </div>
            </div>
            <button className="btn btn-gold" onClick={() => setSuccess(null)} style={{ marginTop: "2rem" }}>
              Submit Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: "76px" }}>
      <div className="page-header">
        <div className="pattern-overlay" />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <button onClick={() => navigate(-1)} className="header-back-link">
            <ArrowLeft size={18} /> Back
          </button>
          <span className="section-tag"><CreditCard size={13} /> Iqama Services</span>
          <h1><span className="gold-text">Iqama</span> Application</h1>
          <div className="gold-divider" />
          <p style={{ color: "var(--text-muted)", marginTop: "0.5rem" }}>
            Saudi residency permit services — registration, renewal, transfer & more.
          </p>
        </div>
      </div>

      <div className="container form-page-layout section">
        {/* Sidebar */}
        <aside className="form-sidebar">
          <div className="sidebar-card">
            <h3 className="gold-text">Services</h3>
            <div className="gold-divider" style={{ margin: "0.75rem 0" }} />
            {Object.entries(SERVICES).map(([key, { name, days }]) => (
              <div
                key={key}
                className={`visa-type-item ${selectedService === key ? "selected" : ""}`}
                onClick={() => selectService(key)}
                style={{ cursor: "pointer" }}
              >
                <div className="vt-name">{name}</div>
                <div className="vt-meta"><span>{days} days</span></div>
              </div>
            ))}
          </div>
          <div className="sidebar-card help-card">
            <AlertCircle size={18} color="var(--gold)" />
            <h4>Required Documents</h4>
            <ul className="doc-list">
              <li>Valid passport copy</li>
              <li>Current Iqama (for renewal)</li>
              <li>Employment contract</li>
              <li>Sponsor/employer letter</li>
              <li>Medical certificate</li>
              <li>Passport photos (4x6)</li>
            </ul>
          </div>
        </aside>

        {/* Form */}
        <form className="app-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-section-title">Select Service</div>
          <div className="service-selector-grid">
            {Object.entries(SERVICES).map(([key, { name }]) => (
              <div
                key={key}
                className={`service-option ${selectedService === key ? "selected" : ""}`}
                onClick={() => selectService(key)}
              >
                <div className="so-name">{name}</div>
              </div>
            ))}
          </div>
          <input type="hidden" {...register("serviceType", { required: "Please select a service" })} />
          {errors.serviceType && <span className="form-error" style={{ display: "block", marginBottom: "1rem" }}>{errors.serviceType.message}</span>}

          <div className="form-section-title">Personal Details</div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input className="form-input" placeholder="As on passport" {...register("fullName", { required: "Full name required" })} />
              {errors.fullName && <span className="form-error">{errors.fullName.message}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Passport Number *</label>
              <input className="form-input" placeholder="e.g. AB1234567" {...register("passportNumber", { required: "Passport number required" })} />
              {errors.passportNumber && <span className="form-error">{errors.passportNumber.message}</span>}
            </div>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Nationality *</label>
              <input className="form-input" placeholder="e.g. Pakistani" {...register("nationality", { required: "Nationality required" })} />
              {errors.nationality && <span className="form-error">{errors.nationality.message}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Iqama Number {serviceType !== "new" ? "*" : "(if applicable)"}</label>
              <input className="form-input" placeholder="10-digit Iqama number" {...register("iqamaNumber")} />
            </div>
          </div>

          <div className="form-section-title" style={{ marginTop: "1.5rem" }}>Employment Information</div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Employer / Sponsor Name *</label>
              <input className="form-input" placeholder="Company or sponsor name" {...register("employer", { required: "Employer name required" })} />
              {errors.employer && <span className="form-error">{errors.employer.message}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Occupation *</label>
              <input className="form-input" placeholder="e.g. Engineer, Driver" {...register("occupation", { required: "Occupation required" })} />
              {errors.occupation && <span className="form-error">{errors.occupation.message}</span>}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">City in Saudi Arabia *</label>
            <select className="form-select" {...register("city", { required: "City is required" })}>
              <option value="">-- Select City --</option>
              {SAUDI_CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            {errors.city && <span className="form-error">{errors.city.message}</span>}
          </div>

          <div className="form-section-title" style={{ marginTop: "1.5rem" }}>Contact Details</div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <input type="email" className="form-input" placeholder="you@example.com" {...register("email", { required: "Email required", pattern: { value: /^\S+@\S+$/, message: "Invalid email" } })} />
              {errors.email && <span className="form-error">{errors.email.message}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number *</label>
              <input className="form-input" placeholder="+966 53 000 0000" {...register("phone", { required: "Phone required" })} />
              {errors.phone && <span className="form-error">{errors.phone.message}</span>}
            </div>
          </div>

          {selectedService && SERVICES[selectedService] && (
            <div className="fee-summary">
              <span>Selected: <strong>{SERVICES[selectedService].name}</strong></span>
            </div>
          )}

          <button type="submit" className="btn btn-gold submit-btn" disabled={loading}>
            {loading ? <><span className="spinner" /> Processing...</> : "Submit Iqama Application"}
          </button>
        </form>
      </div>
    </div>
  );
}

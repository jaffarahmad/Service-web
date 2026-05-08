// src/pages/TrackApplication.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Search, CheckCircle, Clock, AlertCircle, ArrowLeft } from "lucide-react";
import "./Track.css";

export default function TrackApplication() {
  const navigate = useNavigate();
  const [appId, setAppId] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!appId.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await axios.get(`/api/track/${appId.trim()}`);
      if (res.data.success) setResult(res.data.data);
    } catch (err) {
      setError(err.response?.data?.error || "Application not found.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const map = {
      "Approved": "badge-approved",
      "Rejected": "badge-rejected",
      "Under Review": "badge-review",
    };
    const cls = Object.entries(map).find(([k]) => status.includes(k))?.[1] || "badge-pending";
    return <span className={`badge ${cls}`}>{status}</span>;
  };

  return (
    <div style={{ paddingTop: "76px" }}>
      <div className="page-header">
        <div className="pattern-overlay" />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <button onClick={() => navigate(-1)} className="header-back-link">
            <ArrowLeft size={18} /> Back
          </button>
          <span className="section-tag"><Search size={13} /> Application Tracking</span>
          <h1>Track Your <span className="gold-text">Application</span></h1>
          <div className="gold-divider" />
          <p style={{ color: "var(--text-muted)", marginTop: "0.5rem" }}>
            Enter your Application ID to check the current status of your visa or Iqama application.
          </p>
        </div>
      </div>

      <div className="container" style={{ padding: "3rem 1.5rem", maxWidth: "800px" }}>
        {/* Search Box */}
        <form className="track-search" onSubmit={handleTrack}>
          <input
            className="form-input track-input"
            placeholder="Enter Application ID (e.g. VIS-A1B2C3D4)"
            value={appId}
            onChange={(e) => setAppId(e.target.value.toUpperCase())}
          />
          <button type="submit" className="btn btn-gold" disabled={loading}>
            {loading ? <span className="spinner" /> : <Search size={18} />}
            {loading ? "Searching..." : "Track"}
          </button>
        </form>

        {/* Error */}
        {error && (
          <div className="track-error">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="track-result">
            <div className="track-header">
              <div>
                <div className="track-id">{result.applicationId}</div>
                <div className="track-type">{result.visaTypeName || result.serviceTypeName}</div>
              </div>
              {getStatusBadge(result.status)}
            </div>

            {/* Progress */}
            <div className="track-progress">
              {result.statusHistory?.map(({ stage, completed, active, pending }) => (
                <div key={stage} className={`progress-step ${completed ? "completed" : active ? "active" : "pending"}`}>
                  <div className="step-dot">
                    {completed ? <CheckCircle size={16} /> : active ? <Clock size={16} /> : null}
                  </div>
                  <span className="step-label">{stage}</span>
                </div>
              ))}
              <div className="progress-line" />
            </div>

            {/* Details */}
            <div className="track-details">
              <div className="detail-row">
                <span className="detail-label">Applicant Name</span>
                <span className="detail-value">{result.fullName}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Nationality</span>
                <span className="detail-value">{result.nationality}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Submitted</span>
                <span className="detail-value">{new Date(result.submittedAt).toLocaleDateString("en-US", { dateStyle: "medium" })}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Est. Completion</span>
                <span className="detail-value">{new Date(result.estimatedCompletion).toLocaleDateString("en-US", { dateStyle: "medium" })}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Processing Time</span>
                <span className="detail-value">{result.processingDays} Business Days</span>
              </div>
            </div>

            <div className="track-notice">
              <AlertCircle size={14} />
              <span>For urgent queries, contact us with your Application ID.</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

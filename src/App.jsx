// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import VisaApply from "./pages/VisaApply";
import IqamaApply from "./pages/IqamaApply";
import TrackApplication from "./pages/TrackApplication";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import WhatsAppButton from "./components/WhatsAppButton";
import "./styles/global.css";

export default function App() {
  return (
    <Router>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#1a1a2e",
            color: "#e8c97a",
            border: "1px solid #c9a84c",
            fontFamily: "'Cairo', sans-serif",
          },
        }}
      />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/visa/apply" element={<VisaApply />} />
          <Route path="/iqama/apply" element={<IqamaApply />} />
          <Route path="/track" element={<TrackApplication />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </Router>
  );
}

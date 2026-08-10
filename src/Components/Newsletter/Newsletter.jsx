import React, { useState } from "react";
import "./Newsletter.css";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="zc-newsletter">
      <div className="zc-newsletter-inner">
        <div className="zc-newsletter-content">
          <h2 className="zc-newsletter-title">
            Get <span className="zc-newsletter-highlight">Exclusive</span> Deals
          </h2>
          <p className="zc-newsletter-sub">
            Subscribe to our newsletter for weekly offers, new arrivals, and insider-only discounts.
          </p>
        </div>

        {submitted ? (
          <div className="zc-newsletter-success">
            <span className="zc-newsletter-check">✓</span>
            <span>You're in! Watch your inbox for amazing deals.</span>
          </div>
        ) : (
          <form className="zc-newsletter-form" onSubmit={handleSubmit}>
            <div className="zc-newsletter-input-wrap">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="zc-newsletter-mail-icon">
                <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
                <path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="zc-newsletter-input"
                required
              />
            </div>
            <button type="submit" className="zc-newsletter-btn">
              Subscribe
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </form>
        )}

        {/* Decorative blobs */}
        <div className="zc-newsletter-blob zc-newsletter-blob--1" aria-hidden="true" />
        <div className="zc-newsletter-blob zc-newsletter-blob--2" aria-hidden="true" />
      </div>
    </section>
  );
}

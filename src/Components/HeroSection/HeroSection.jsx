import React from "react";
import { useNavigate } from "react-router-dom";
import "./HeroSection.css";

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="zc-hero-fresh-root">
      <div className="zc-hero-fresh-container">
        {/* Main Curved Banner Card - Compact Height */}
        <div className="zc-hero-curved-card">
          <div className="zc-hero-grid">

            {/* Left Content Column */}
            <div className="zc-hero-left-content">
              <h1 className="zc-hero-main-title">
                We bring the store <br className="d-none d-md-block" />
                to your door.
              </h1>

              <p className="zc-hero-subtext">
                We help you to give fresh food items in your door very fast so
                just order your desire products.
              </p>

              {/* Shop Now CTA Button */}
              <div className="zc-hero-cta-row">
                <button
                  type="button"
                  className="zc-hero-shop-btn"
                  onClick={() => {
                    const el = document.getElementById("categories-section");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Shop Now
                </button>
              </div>
            </div>

            {/* Right Courier & Fresh Produce Photo */}
            <div className="zc-hero-right-visual">
              {/* Floating Review Badge */}
              <div className="zc-floating-review-badge">
                <div className="zc-badge-bag-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <rect width="24" height="24" rx="6" fill="#84CC16" />
                    <path d="M7 9h10l-1 10H8L7 9z" fill="#FFFFFF" />
                    <path d="M10 9V7a2 2 0 0 1 4 0v2" stroke="#FFFFFF" strokeWidth="1.6" />
                  </svg>
                </div>
                <div className="zc-badge-review-info">
                  <strong>Very Fast Delivery</strong>
                  <div className="zc-badge-stars">
                    <span className="zc-star-icon">★</span>
                    <span className="zc-rating-val">4.5</span>
                    <span className="zc-review-count">(12k Review)</span>
                  </div>
                </div>
              </div>

              {/* Delivery Courier image */}
              <div className="zc-courier-img-frame">
                <img
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80"
                  alt="Friendly Courier delivering fresh groceries"
                  className="zc-courier-photo"
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
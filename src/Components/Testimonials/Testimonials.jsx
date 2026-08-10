import React from "react";
import "./Testimonials.css";

const REVIEWS = [
  {
    name: "Priya Sharma",
    initials: "PS",
    color: "#5b2eff",
    stars: 5,
    text: "ZippyCart literally delivers in 10 minutes! I ordered milk and snacks at 7 AM and they were at my door before my tea was ready. Incredible service!",
    tag: "Verified Buyer",
  },
  {
    name: "Arjun Mehta",
    initials: "AM",
    color: "#1dbf73",
    stars: 5,
    text: "The freshness of fruits and vegetables is outstanding. It's like shopping at a premium market but from my couch. Never going back to the old way!",
    tag: "Verified Buyer",
  },
  {
    name: "Sneha Kapoor",
    initials: "SK",
    color: "#ff5e3a",
    stars: 4,
    text: "Love the deals and discounts! The app is super easy to use and the delivery partners are always polite. My go-to for daily essentials now.",
    tag: "Verified Buyer",
  },
];

function Stars({ count }) {
  return (
    <div className="zc-stars">
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={i < count ? "currentColor" : "none"}
          className={i < count ? "zc-star--filled" : "zc-star--empty"}
        >
          <path
            d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="zc-testimonials">
      <div className="zc-testimonials-head">
        <h2 className="zc-testimonials-title">
          What Our <span className="zc-testimonials-accent">Customers</span> Say
        </h2>
        <p className="zc-testimonials-sub">
          Trusted by over 2 million happy shoppers across India
        </p>
      </div>

      <div className="zc-testimonials-grid">
        {REVIEWS.map((r, i) => (
          <div className="zc-review-card" key={i}>
            <div className="zc-review-header">
              <div
                className="zc-review-avatar"
                style={{ background: r.color }}
              >
                {r.initials}
              </div>
              <div className="zc-review-meta">
                <strong className="zc-review-name">{r.name}</strong>
                <span className="zc-review-tag">{r.tag}</span>
              </div>
            </div>
            <Stars count={r.stars} />
            <p className="zc-review-text">"{r.text}"</p>
          </div>
        ))}
      </div>
    </section>
  );
}

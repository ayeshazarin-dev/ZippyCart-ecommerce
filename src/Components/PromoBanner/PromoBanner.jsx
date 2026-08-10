import React from "react";
import "./PromoBanner.css";

const PROMOS = [
  {
    icon: "🚀",
    title: "Free Delivery",
    text: "On orders above ₹199",
  },
  {
    icon: "⚡",
    title: "10-Min Delivery",
    text: "Lightning-fast to your door",
  },
  {
    icon: "🔒",
    title: "Secure Payments",
    text: "100% safe & encrypted",
  },
  {
    icon: "↩️",
    title: "Easy Returns",
    text: "No-hassle refund policy",
  },
];

export default function PromoBanner() {
  return (
    <section className="zc-promo">
      <div className="zc-promo-inner">
        {PROMOS.map((p, i) => (
          <div className="zc-promo-card" key={i}>
            <span className="zc-promo-icon">{p.icon}</span>
            <div className="zc-promo-text">
              <strong>{p.title}</strong>
              <span>{p.text}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

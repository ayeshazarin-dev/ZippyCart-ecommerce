import React from "react";
import { useNavigate } from "react-router-dom";
import Productcard from "../Productcard/Productcard";
import "./Product.css";
import products from "../../data/products";

const DEALS = products.filter((p) => p.discount);

/* ---------- Section title labels per category ---------- */
const CATEGORY_LABELS = {
  cafe:        "Café Corner",
  home:        "Home Essentials",
  toys:        "Toys & Games",
  fresh:       "Fresh Picks For You",
  electronics: "Electronics Hub",
  mobiles:     "Mobile Accessories",
  beauty:      "Beauty & Personal Care",
  fashion:     "Fashion Store",
  girls:       "Care Her",
};

export function DealsStrip() {
    const navigate = useNavigate();

    return (
        <section className="zc-section">
            <div className="zc-section-head">
                <h2 className="zc-section-title">
                    Today's <span className="zc-section-title-accent">Deals</span>
                </h2>
                <button className="zc-section-viewall" type="button" onClick={() => navigate("/category/deals")}>
                    View All
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
            </div>
            <div className="zc-scroll-row">
                {DEALS.map((p) => (
                    <div className="zc-scroll-item" key={p.id}>
                        <Productcard {...p} />
                    </div>
                ))}
            </div>
        </section>
    );
}

export function ProductGrid({ category = "fresh", title }) {
    const navigate = useNavigate();
    const items = products.filter((p) => p.category === category);

    if (items.length === 0) return null;

    const heading = title || CATEGORY_LABELS[category] || category;

    return (
        <section className="zc-section">
            <div className="zc-section-head">
                <h2 className="zc-section-title">{heading}</h2>
                <button
                    className="zc-section-viewall"
                    type="button"
                    onClick={() => navigate(`/category/${category}`)}
                >
                    View All
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
            </div>
            <div className="zc-grid">
                {items.map((p) => (
                    <Productcard key={p.id} {...p} />
                ))}
            </div>
        </section>
    );
}
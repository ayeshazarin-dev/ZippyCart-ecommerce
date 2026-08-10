import React, { useRef } from "react";
import "./Categories.css";

export const CATEGORIES = [
  {
    key: "fresh",
    label: "Vegetables",
    count: "50+ Items",
    bgColor: "#DCFCE7", // Mint / Green
    icon: (
      <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <path d="M18 7c-3.5 0-6 2.8-6 6.2 0 2.2 1.2 4.2 3 5.4L13.5 30h9l-1.5-11.4c1.8-1.2 3-3.2 3-5.4C24 9.8 21.5 7 18 7z" fill="#16A34A" />
        <circle cx="13" cy="13" r="4" fill="#22C55E" />
        <circle cx="23" cy="13" r="4" fill="#22C55E" />
        <circle cx="18" cy="9.5" r="4.5" fill="#4ADE80" />
      </svg>
    ),
  },
  {
    key: "fruits",
    label: "Fruits",
    count: "70+ Items",
    bgColor: "#FEF08A", // Yellow
    icon: (
      <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <circle cx="15" cy="20" r="8" fill="#EF4444" />
        <circle cx="22" cy="19" r="7" fill="#F59E0B" />
        <path d="M15 12c0-3.5 2.5-6 4.5-6" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M19.5 6c2.5 1 3.5 0 4.5-1.5" stroke="#15803D" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: "dairy",
    label: "Dairy",
    count: "50+ Items",
    bgColor: "#DBEAFE", // Blue
    icon: (
      <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <rect x="11" y="11" width="14" height="18" rx="3" fill="#2563EB" />
        <path d="M13 11V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4" fill="#60A5FA" />
        <circle cx="18" cy="20" r="3.5" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    key: "seafood",
    label: "Seafood",
    count: "20+ Items",
    bgColor: "#FFE4E6", // Rose / Coral
    icon: (
      <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <path d="M9 18c2.5-5 8-7 12.5-4.5 3.5 2 5.5 6 4.5 9.5-1 2.5-3.5 4.5-7 4.5-4.5 0-8-3.5-8-7 0-1 .5-2 1.5-2.5" fill="#F43F5E" />
        <path d="M21.5 13.5c2.5-1 5-1 7.5 0" stroke="#BE123C" strokeWidth="2" strokeLinecap="round" />
        <circle cx="13.5" cy="17" r="1.8" fill="#881337" />
      </svg>
    ),
  },
  {
    key: "meat",
    label: "Meat",
    count: "7+ Items",
    bgColor: "#FEE2E2", // Soft Red
    icon: (
      <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <ellipse cx="18" cy="18" rx="11" ry="7.5" fill="#DC2626" />
        <ellipse cx="18" cy="18" rx="6" ry="3.8" fill="#FCA5A5" />
        <circle cx="15" cy="17" r="2.2" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    key: "egg",
    label: "Eggs",
    count: "7+ Items",
    bgColor: "#FEF9C3", // Cream Yellow
    icon: (
      <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <ellipse cx="14" cy="19" rx="6" ry="8.5" fill="#FACC15" />
        <ellipse cx="22" cy="19" rx="6" ry="8.5" fill="#FDE047" />
        <path d="M8 27h20l-2.5 5H10.5L8 27z" fill="#D97706" />
      </svg>
    ),
  },
  {
    key: "cafe",
    label: "Café & Bakery",
    count: "40+ Items",
    bgColor: "#FFEDD5", // Orange
    icon: (
      <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <rect x="9" y="12" width="15" height="15" rx="3.5" fill="#D97706" />
        <path d="M24 15h3.5a3.5 3.5 0 0 1 0 7H24" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M13 7c0 2.5 2.5 2.5 2.5 4M19 7c0 2.5 2.5 2.5 2.5 4" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: "home",
    label: "Home Care",
    count: "60+ Items",
    bgColor: "#EDE9FE", // Lavender
    icon: (
      <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <path d="M7 16L18 7l11 9v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V16z" fill="#7C3AED" />
        <rect x="14" y="19" width="8" height="9" fill="#F5F3FF" />
      </svg>
    ),
  },
  {
    key: "electronics",
    label: "Electronics",
    count: "45+ Items",
    bgColor: "#CCFBF1", // Teal
    icon: (
      <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <rect x="8" y="10" width="20" height="14" rx="2.5" fill="#0D9488" />
        <path d="M13 28h10M18 24v4" stroke="#0D9488" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: "beauty",
    label: "Beauty & Care",
    count: "35+ Items",
    bgColor: "#FCE7F3", // Pink
    icon: (
      <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <path d="M13 9h10v18a3.5 3.5 0 0 1-3.5 3.5h-3a3.5 3.5 0 0 1-3.5-3.5V9z" fill="#DB2777" />
        <rect x="15" y="4" width="6" height="5" rx="1" fill="#F472B6" />
      </svg>
    ),
  },
];

export default function Categories({ active = "all", onSelect }) {
  const scrollRef = useRef(null);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -300 : 300;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="zc-cat-section-root" id="categories-section">
      <div className="zc-cat-container">

        {/* Section Heading & Navigation Arrows */}
        <div className="zc-cat-header-row">
          <div className="zc-cat-title-wrap">
            <h2 className="zc-cat-section-title">Shop By Category</h2>
            <p className="zc-cat-section-subtitle">
              Explore 500+ fresh daily groceries handpicked for you
            </p>
          </div>

          <div className="zc-cat-arrows-wrap">
            <button
              type="button"
              className="zc-cat-arrow-btn zc-cat-arrow-prev"
              onClick={() => handleScroll("left")}
              aria-label="Previous Categories"
              title="Scroll Left"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <button
              type="button"
              className="zc-cat-arrow-btn zc-cat-arrow-next zc-cat-arrow-active"
              onClick={() => handleScroll("right")}
              aria-label="Next Categories"
              title="Scroll Right"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Categories Horizontal Carousel */}
        <div className="zc-cat-scroll-track" ref={scrollRef}>
          {CATEGORIES.map((c) => {
            const isSelected = active === c.key;

            return (
              <div
                key={c.key}
                className={`zc-cat-card ${isSelected ? "zc-cat-card--selected" : ""}`}
                onClick={() => onSelect?.(isSelected ? "all" : c.key)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter") onSelect?.(isSelected ? "all" : c.key);
                }}
              >
                {/* Pastel Circular Icon Wrap */}
                <div className="zc-cat-icon-circle" style={{ backgroundColor: c.bgColor }}>
                  {c.icon}
                </div>

                <div className="zc-cat-info">
                  <h3 className="zc-cat-card-title">{c.label}</h3>
                  <span className="zc-cat-card-count">{c.count}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
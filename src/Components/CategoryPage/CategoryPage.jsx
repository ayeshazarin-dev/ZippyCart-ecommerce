import React, { useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import products from "../../data/products";
import { CATEGORIES } from "../Categories/Categories";
import Productcard from "../Productcard/Productcard";
import NavBar from "../NavBar/NavBar";
import Footer from "../Footer/Footer";
import "./CategoryPage.css";

export default function CategoryPage() {
  const { key } = useParams();
  const navigate = useNavigate();

  const [sortBy, setSortBy] = useState("popular"); // "popular" | "price-asc" | "price-desc" | "discount"
  const [vegOnly, setVegOnly] = useState(false);

  const isDeals = key === "deals";
  const category = isDeals
    ? { key: "deals", label: "Today's Deals" }
    : CATEGORIES.find((c) => c.key === key);

  const rawItems = isDeals
    ? products.filter((p) => p.discount)
    : products.filter((p) => p.category === key);

  // Apply Filter and Sorting
  const filteredItems = useMemo(() => {
    let list = [...rawItems];

    if (vegOnly) {
      list = list.filter((p) => p.isVeg);
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === "discount") {
      list.sort((a, b) => {
        const getDisc = (d) => (d ? parseInt(d, 10) : 0);
        return getDisc(b.discount) - getDisc(a.discount);
      });
    }

    return list;
  }, [rawItems, sortBy, vegOnly]);

  if (!category || rawItems.length === 0) {
    return (
      <>
        <NavBar />
        <main className="zc-catpage">
          <div className="zc-catpage-empty">
            <div className="zc-catpage-empty-icon">🔍</div>
            <h2>Category Not Found</h2>
            <p>We couldn't find any products in this category.</p>
            <button className="zc-catpage-back" onClick={() => navigate("/")} type="button">
              Back to Home
            </button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <NavBar />
      <main className="zc-catpage">
        <div className="zc-catpage-container">
          {/* Header */}
          <div className="zc-catpage-header">
            <button className="zc-catpage-back-btn" onClick={() => navigate("/")} type="button">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div>
              <h1 className="zc-catpage-title">{category.label}</h1>
              <p className="zc-catpage-count">{filteredItems.length} products available</p>
            </div>
          </div>

          {/* Filter & Sort Controls Bar */}
          <div className="zc-filter-bar">
            <div className="zc-filter-left">
              <button
                type="button"
                className={`zc-filter-chip ${vegOnly ? "zc-chip-active" : ""}`}
                onClick={() => setVegOnly((v) => !v)}
              >
                <span className="zc-veg-indicator-dot" />
                100% Veg Only
              </button>
            </div>

            <div className="zc-filter-right">
              <span className="zc-sort-label">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="zc-sort-select"
              >
                <option value="popular">Popularity</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="discount">Biggest Discount</option>
              </select>
            </div>
          </div>

          {/* Product grid */}
          {filteredItems.length === 0 ? (
            <div className="zc-catpage-empty">
              <h4>No matching products</h4>
              <p>Try turning off the Veg Only filter to see more items.</p>
              <button
                type="button"
                className="zc-catpage-back"
                onClick={() => setVegOnly(false)}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="zc-catpage-grid">
              {filteredItems.map((p) => (
                <Productcard key={p.id} {...p} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

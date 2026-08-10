import React, { useState } from "react";
import { useCart } from "../../context/CartContext";
import "./LocationModal.css";

const POPULAR_LOCATIONS = [
  { area: "Sector 47", city: "Gurugram", pincode: "122018", tag: "Home", eta: "10 mins" },
  { area: "Cyber City, DLF Phase 2", city: "Gurugram", pincode: "122002", tag: "Work", eta: "8 mins" },
  { area: "Indiranagar", city: "Bengaluru", pincode: "560038", tag: "Saved", eta: "9 mins" },
  { area: "Koramangala 4th Block", city: "Bengaluru", pincode: "560034", tag: "Saved", eta: "11 mins" },
  { area: "Bandra West", city: "Mumbai", pincode: "400050", tag: "Saved", eta: "10 mins" },
  { area: "Connaught Place", city: "New Delhi", pincode: "110001", tag: "Saved", eta: "12 mins" },
];

export default function LocationModal() {
  const { isLocationModalOpen, setIsLocationModalOpen, selectedLocation, setSelectedLocation, showToast } = useCart();
  const [query, setQuery] = useState("");

  if (!isLocationModalOpen) return null;

  const handleSelect = (loc) => {
    setSelectedLocation(loc);
    setIsLocationModalOpen(false);
    showToast(`Delivery location updated to ${loc.area}, ${loc.city}! 📍`);
  };

  const filtered = POPULAR_LOCATIONS.filter(
    (l) =>
      l.area.toLowerCase().includes(query.toLowerCase()) ||
      l.city.toLowerCase().includes(query.toLowerCase()) ||
      l.pincode.includes(query)
  );

  return (
    <div className="zc-modal-backdrop" onClick={() => setIsLocationModalOpen(false)}>
      <div className="zc-loc-modal" onClick={(e) => e.stopPropagation()}>
        <div className="zc-loc-header">
          <div className="zc-loc-title-group">
            <span className="zc-loc-pin-icon">📍</span>
            <h3 className="zc-loc-title">Select Delivery Location</h3>
          </div>
          <button
            type="button"
            className="zc-loc-close-btn"
            onClick={() => setIsLocationModalOpen(false)}
          >
            ✕
          </button>
        </div>

        {/* Search input */}
        <div className="zc-loc-search-wrap">
          <input
            type="text"
            placeholder="Search area, city or pincode..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="zc-loc-input"
            autoFocus
          />
        </div>

        {/* Current location tag */}
        <div className="zc-current-loc-badge">
          <span className="zc-dot-pulse" />
          <span>Current: <strong>{selectedLocation.area}, {selectedLocation.city} ({selectedLocation.pincode})</strong></span>
        </div>

        {/* Suggested locations */}
        <div className="zc-loc-list">
          {filtered.map((loc, idx) => (
            <div
              key={idx}
              className={`zc-loc-item ${
                selectedLocation.area === loc.area ? "zc-loc-item--selected" : ""
              }`}
              onClick={() => handleSelect(loc)}
            >
              <div className="zc-loc-item-left">
                <span className="zc-loc-tag-pill">{loc.tag}</span>
                <div>
                  <strong className="zc-loc-item-area">{loc.area}</strong>
                  <span className="zc-loc-item-city">{loc.city} - {loc.pincode}</span>
                </div>
              </div>
              <span className="zc-loc-eta-badge">⚡ {loc.eta}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

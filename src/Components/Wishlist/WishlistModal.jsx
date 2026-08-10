import React from "react";
import { useCart } from "../../context/CartContext";
import Productcard from "../Productcard/Productcard";
import "./WishlistModal.css";

export default function WishlistModal() {
  const { isWishlistOpen, setIsWishlistOpen, wishlist } = useCart();

  if (!isWishlistOpen) return null;

  return (
    <div className="zc-modal-backdrop" onClick={() => setIsWishlistOpen(false)}>
      <div className="zc-wishlist-modal" onClick={(e) => e.stopPropagation()}>
        <div className="zc-wishlist-header">
          <h3 className="zc-wishlist-title">({wishlist.length})</h3>
          <button
            type="button"
            className="zc-wishlist-close-btn"
            onClick={() => setIsWishlistOpen(false)}
            aria-label="Close Wishlist"
          >
            ✕
          </button>
        </div>

        {wishlist.length === 0 ? (
          <div className="zc-wishlist-empty-container">
            {/* Custom Empty Wishlist Illustration matching reference image */}
            <div className="zc-empty-art-wrap">
              <svg
                width="340"
                height="220"
                viewBox="0 0 340 220"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="zc-empty-art-svg"
              >
                {/* Floating Confetti Elements */}
                <polygon points="120,40 126,45 120,50" fill="#2563EB" />
                <polygon points="215,95 220,100 216,104" fill="#2563EB" />
                <polygon points="190,60 196,55 194,64" fill="#EAB308" />
                <circle cx="85" cy="120" r="2.5" fill="#EAB308" />
                <polygon points="160,82 165,77 167,84" fill="#EF4444" />
                <circle cx="210" cy="40" r="2" fill="#2563EB" />

                {/* Top-Left Blue Lamp / Furniture */}
                <g transform="translate(108, 54)">
                  <path d="M4 14h12l-3-10H7L4 14z" fill="#2563EB" />
                  <rect x="9" y="14" width="2" height="6" fill="#1D4ED8" />
                  <path d="M6 20h8v2H6v-2z" fill="#1D4ED8" />
                </g>

                {/* Top-Right Blue Upload Box */}
                <g transform="translate(162, 50)">
                  <rect width="18" height="18" rx="2" fill="#2563EB" />
                  <path d="M9 5l-4 5h2.5v5h3V10H13L9 5z" fill="#FFFFFF" />
                </g>

                {/* Center-Left Yellow Book */}
                <g transform="translate(128, 66)">
                  <rect width="14" height="18" rx="1.5" fill="#EAB308" />
                  <line x1="3" y1="4" x2="11" y2="4" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="3" y1="8" x2="11" y2="8" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
                </g>

                {/* Left Red Phone */}
                <g transform="translate(94, 90)">
                  <rect width="16" height="24" rx="3" fill="#EF4444" />
                  <rect x="2" y="3" width="12" height="16" rx="1" fill="#FFFFFF" />
                  <circle cx="8" cy="21.5" r="1" fill="#FFFFFF" />
                </g>

                {/* Bottom-Left Yellow Price Tag */}
                <g transform="translate(93, 134) rotate(-35)">
                  <path d="M0 4a4 4 0 0 1 4-4h8l8 8-8 8H4a4 4 0 0 1-4-4V4z" fill="#EAB308" />
                  <circle cx="5" cy="8" r="1.5" fill="#FFFFFF" />
                </g>

                {/* Right Red T-Shirt */}
                <g transform="translate(192, 86)">
                  <path
                    d="M6 0h12l3 4 5-2-2 7-3 1v12H3V10L0 9l-2-7 5 2 3-4z"
                    fill="#EF4444"
                  />
                  <path d="M8 0c0 2.5 2 4 4 4s4-1.5 4-4H8z" fill="#FFFFFF" />
                </g>

                {/* Bottom-Right Yellow Delivery Car */}
                <g transform="translate(193, 136)">
                  <path d="M2 7h14l3 5v6H0v-6l2-5z" fill="#EAB308" />
                  <rect x="4" y="3" width="10" height="4" fill="#FACC15" />
                  <circle cx="4.5" cy="18" r="2.5" fill="#333333" />
                  <circle cx="14.5" cy="18" r="2.5" fill="#333333" />
                </g>

                {/* LAPTOP BASE & SCREEN */}
                {/* Laptop Top Screen Frame */}
                <rect x="112" y="92" width="76" height="52" rx="4" fill="#333333" />
                {/* Screen Display */}
                <rect x="116" y="96" width="68" height="44" rx="2" fill="#F3F4F6" />

                {/* Card with Heart inside screen */}
                <rect x="140" y="104" width="20" height="26" rx="2" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1" />
                <path
                  d="M150 114a2.5 2.5 0 0 0-3.5-3.5L150 114l3.5-3.5a2.5 2.5 0 0 0-3.5 3.5l-3.5 3.5 3.5-3.5z"
                  fill="#9CA3AF"
                />
                <circle cx="150" cy="115" r="2.8" fill="#9CA3AF" />
                <rect x="144" y="123" width="12" height="2" rx="1" fill="#E5E7EB" />

                {/* Laptop Bottom Keyboard Base */}
                <path d="M102 144h96l-4 6H106l-4-6z" fill="#E5E7EB" />
                <line x1="102" y1="144" x2="198" y2="144" stroke="#D1D5DB" strokeWidth="1" />
                <rect x="142" y="146" width="16" height="2" rx="1" fill="#D1D5DB" />
              </svg>
            </div>

            {/* Typography matching reference image */}
            <h3 className="zc-empty-wishlist-heading">Empty Wishlist</h3>
            <p className="zc-empty-wishlist-sub">
              You have no items in your wishlist. Start adding!
            </p>

            <button
              type="button"
              className="zc-empty-wishlist-action-btn"
              onClick={() => setIsWishlistOpen(false)}
            >
              Start Adding Items
            </button>
          </div>
        ) : (
          <div className="zc-wishlist-grid">
            {wishlist.map((p) => (
              <Productcard key={p.id} {...p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

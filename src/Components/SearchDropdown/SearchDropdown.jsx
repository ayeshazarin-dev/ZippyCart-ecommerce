import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import products from "../../data/products";
import "./SearchDropdown.css";

export default function SearchDropdown({ query, onClose, onSelectProduct }) {
  const navigate = useNavigate();
  const { addToCart, items, updateQty } = useCart();

  if (!query || query.trim().length === 0) return null;

  const matches = products.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase()) ||
    p.description.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 6);

  const handleProductClick = (id) => {
    onClose?.();
    navigate(`/product/${id}`);
  };

  return (
    <div className="zc-search-dropdown-card">
      <div className="zc-search-dropdown-header">
        <span>Matching Products ({matches.length})</span>
        <button type="button" onClick={onClose} className="zc-search-close-x">✕</button>
      </div>

      {matches.length === 0 ? (
        <div className="zc-search-empty">
          <span className="zc-search-empty-icon">🔍</span>
          <p>No products found for "<strong>{query}</strong>"</p>
          <span className="zc-search-hint">Try searching for "milk", "coffee", "bread" or "chips"</span>
        </div>
      ) : (
        <div className="zc-search-results-list">
          {matches.map((p) => {
            const cartItem = items.find((i) => i.id === p.id);
            const count = cartItem ? cartItem.qty : 0;

            return (
              <div
                key={p.id}
                className="zc-search-result-item"
                onClick={() => handleProductClick(p.id)}
              >
                <div className="zc-search-img-wrap" style={!p.image ? { background: p.gradient } : {}}>
                  {p.image ? (
                    <img src={p.image} alt={p.name} className="zc-search-thumb" />
                  ) : (
                    <span>{p.emoji}</span>
                  )}
                </div>

                <div className="zc-search-item-details">
                  <h4 className="zc-search-item-title">{p.name}</h4>
                  <span className="zc-search-item-unit">{p.qty} &bull; {p.category.toUpperCase()}</span>
                  <div className="zc-search-price-row">
                    <strong className="zc-search-price-val">₹{p.price}</strong>
                    {p.mrp && <span className="zc-search-mrp-val">₹{p.mrp}</span>}
                    {p.discount && <span className="zc-search-disc-pill">{p.discount}</span>}
                  </div>
                </div>

                <div className="zc-search-action-wrap" onClick={(e) => e.stopPropagation()}>
                  {count === 0 ? (
                    <button
                      type="button"
                      className="zc-search-add-btn"
                      onClick={() => addToCart(p)}
                    >
                      ADD
                    </button>
                  ) : (
                    <div className="zc-search-stepper">
                      <button type="button" onClick={() => updateQty(p.id, count - 1)}>−</button>
                      <span>{count}</span>
                      <button type="button" onClick={() => updateQty(p.id, count + 1)}>+</button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

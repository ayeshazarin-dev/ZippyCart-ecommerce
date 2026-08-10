import React from "react";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import NavBar from "../NavBar/NavBar";
import Footer from "../Footer/Footer";
import "./CartPage.css";

export default function CartPage() {
  const { items, updateQty, removeFromCart, clearCart, totalItems, totalPrice } = useCart();
  const navigate = useNavigate();

  const savings = items.reduce((sum, i) => {
    if (i.mrp && i.mrp > i.price) {
      return sum + (i.mrp - i.price) * i.qty;
    }
    return sum;
  }, 0);

  const deliveryFee = totalPrice >= 199 ? 0 : 25;
  const finalTotal = totalPrice + deliveryFee;

  return (
    <>
      <NavBar />
      <main className="zc-cart-page">
        <div className="zc-cart-container">
          {/* Header */}
          <div className="zc-cart-header">
            <button className="zc-cart-back" onClick={() => navigate("/")} type="button">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <h1 className="zc-cart-heading">

              {totalItems > 0 && <span className="zc-cart-count">({totalItems} items)</span>}
            </h1>
            {items.length > 0 && (
              <button className="zc-cart-clear" onClick={clearCart} type="button">
                Clear All
              </button>
            )}
          </div>

          {items.length === 0 ? (
            /* Empty state */
            <div className="zc-cart-empty">
              <div className="zc-cart-empty-icon">🛒</div>
              <h2 className="zc-cart-empty-title">Your cart is empty</h2>
              <p className="zc-cart-empty-text">Looks like you haven't added anything yet. Explore our products and find something you love!</p>
              <button className="zc-cart-empty-btn" onClick={() => navigate("/")} type="button">
                Start Shopping
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          ) : (
            <div className="zc-cart-body">
              {/* Items list */}
              <div className="zc-cart-items">
                {/* Delivery badge */}
                <div className="zc-cart-delivery-strip">
                  <span className="zc-cart-delivery-dot" />
                  <span>Delivery in <strong>10 minutes</strong></span>
                </div>

                {items.map((item) => (
                  <div className="zc-cart-item" key={item.id}>
                    <div className="zc-cart-item-img" style={!item.image ? { background: item.gradient } : { background: "#faf8ff" }}>
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="zc-cart-item-photo" />
                      ) : (
                        <span>{item.emoji}</span>
                      )}
                    </div>

                    <div className="zc-cart-item-info">
                      <h3 className="zc-cart-item-name">{item.name}</h3>
                      <span className="zc-cart-item-qty-label">{item.qty}</span>
                      <div className="zc-cart-item-prices">
                        <span className="zc-cart-item-price">₹{item.price * item.qty}</span>
                        {item.mrp && (
                          <span className="zc-cart-item-mrp">₹{item.mrp * item.qty}</span>
                        )}
                      </div>
                    </div>

                    <div className="zc-cart-item-actions">
                      <div className="zc-cart-item-stepper">
                        <button type="button" onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                        <span>{item.qty}</span>
                        <button type="button" onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                      </div>
                      <button
                        className="zc-cart-item-remove"
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label="Remove item"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                          <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div className="zc-cart-summary">
                <h3 className="zc-cart-summary-title">Order Summary</h3>

                <div className="zc-cart-summary-row">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>₹{totalPrice}</span>
                </div>

                {savings > 0 && (
                  <div className="zc-cart-summary-row zc-cart-summary-savings">
                    <span>You Save</span>
                    <span>−₹{savings}</span>
                  </div>
                )}

                <div className="zc-cart-summary-row">
                  <span>Delivery Fee</span>
                  <span className={deliveryFee === 0 ? "zc-cart-free" : ""}>
                    {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                  </span>
                </div>

                {deliveryFee > 0 && (
                  <p className="zc-cart-free-hint">
                    Add ₹{199 - totalPrice} more for free delivery
                  </p>
                )}

                <div className="zc-cart-summary-divider" />

                <div className="zc-cart-summary-row zc-cart-summary-total">
                  <span>Total</span>
                  <span>₹{finalTotal}</span>
                </div>

                <button className="zc-cart-checkout-btn" type="button">
                  Proceed to Checkout
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                <p className="zc-cart-secure">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                  Secure checkout powered by ZippyCart
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

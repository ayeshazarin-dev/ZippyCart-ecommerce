import React, { useState } from "react";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./CartDrawer.css";

export default function CartDrawer() {
  const {
    items,
    updateQty,
    removeFromCart,
    clearCart,
    totalItems,
    itemTotal,
    deliveryFee,
    isFreeDelivery,
    freeDeliveryShortfall,
    appliedCoupon,
    couponDiscount,
    couponError,
    applyCoupon,
    removeCoupon,
    availableCoupons,
    finalPayable,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    setIsCheckoutOpen,
    selectedLocation,
  } = useCart();

  const [couponInput, setCouponInput] = useState("");
  const navigate = useNavigate();

  if (!isCartDrawerOpen) return null;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponInput.trim()) {
      applyCoupon(couponInput);
    }
  };

  const handleProceedCheckout = () => {
    setIsCartDrawerOpen(false);
    setIsCheckoutOpen(true);
  };

  const progressPercent = Math.min(100, Math.round((itemTotal / 199) * 100));

  return (
    <div className="zc-drawer-overlay" onClick={() => setIsCartDrawerOpen(false)}>
      <aside className="zc-drawer" onClick={(e) => e.stopPropagation()} aria-label="Shopping Cart">
        {/* Header */}
        <div className="zc-drawer-header">
          <div className="zc-drawer-title-wrap">
            {/* <h2 className="zc-drawer-title">My Cart</h2> */}
            <span className="zc-drawer-badge">{totalItems} items</span>
          </div>

          <button
            className="zc-drawer-close"
            onClick={() => setIsCartDrawerOpen(false)}
            type="button"
            aria-label="Close Cart"
          >
            ✕
          </button>
        </div>

        {/* Free Delivery Meter */}
        <div className="zc-delivery-meter d-none" >
          <div className="zc-meter-text">
            {isFreeDelivery ? (
              <span className="zc-meter-free">🎉 You have unlocked <strong>FREE Delivery!</strong></span>
            ) : (
              <span>Add <strong>₹{freeDeliveryShortfall}</strong> more for <strong>FREE Delivery</strong></span>
            )}
            <span className="zc-meter-truck">🚚</span>
          </div>
          <div className="zc-meter-bar-track">
            <div
              className={`zc-meter-bar-fill ${isFreeDelivery ? "zc-meter-bar-complete" : ""}`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Delivery ETA banner */}
        <div className="zc-drawer-eta-banner">
          <span className="zc-drawer-pulse" />
          <div className="zc-drawer-eta-details">
            <strong>Delivering in 10 minutes</strong>
            <span>to {selectedLocation.area}, {selectedLocation.city}</span>
          </div>
        </div>

        {/* Body content */}
        {items.length === 0 ? (
          <div className="zc-drawer-empty">
            <div className="zc-drawer-empty-svg-wrap">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
                <circle cx="9" cy="21" r="1.5" fill="#5B6E41" />
                <circle cx="20" cy="21" r="1.5" fill="#5B6E41" />
                <path
                  d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"
                  stroke="#18181B"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3>Your Cart is Empty</h3>
            <p>Add your favourite groceries, snacks &amp; drinks to get them delivered in 10 mins!</p>
            <button
              className="zc-drawer-shop-btn"
              onClick={() => setIsCartDrawerOpen(false)}
              type="button"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="zc-drawer-body">
            {/* Items list */}
            <div className="zc-drawer-items">
              {items.map((item) => (
                <div className="zc-drawer-item" key={item.id}>
                  <div className="zc-drawer-item-img">
                    {item.image ? (
                      <img src={item.image} alt={item.name} />
                    ) : (
                      <span>{item.emoji}</span>
                    )}
                  </div>

                  <div className="zc-drawer-item-info">
                    <h4 className="zc-drawer-item-name">{item.name}</h4>
                    <span className="zc-drawer-item-qty">{item.qty}</span>
                    <div className="zc-drawer-item-prices">
                      <span className="zc-drawer-price-now">₹{item.price * item.qty}</span>
                      {item.mrp && (
                        <span className="zc-drawer-price-mrp">₹{item.mrp * item.qty}</span>
                      )}
                    </div>
                  </div>

                  <div className="zc-drawer-item-stepper">
                    <button type="button" onClick={() => updateQty(item.id, item.qty - 1)}>
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button type="button" onClick={() => updateQty(item.id, item.qty + 1)}>
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Coupons Section */}
            <div className="zc-drawer-coupons">
              <h4 className="zc-coupons-heading">Apply Coupon</h4>
              {appliedCoupon ? (
                <div className="zc-applied-coupon-pill">
                  <div className="zc-applied-left">
                    <span className="zc-coupon-check">✓</span>
                    <div>
                      <strong>{appliedCoupon.code}</strong>
                      <span>Saved ₹{couponDiscount}</span>
                    </div>
                  </div>
                  <button type="button" onClick={removeCoupon} className="zc-coupon-remove-btn">
                    Remove
                  </button>
                </div>
              ) : (
                <>
                  <form className="zc-coupon-form" onSubmit={handleApplyCoupon}>
                    <input
                      type="text"
                      placeholder="Enter Promo Code"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      className="zc-coupon-input"
                    />
                    <button type="submit" className="zc-coupon-apply-btn">
                      Apply
                    </button>
                  </form>
                  {couponError && <p className="zc-coupon-error">{couponError}</p>}

                  {/* Quick coupon suggestions */}
                  <div className="zc-coupon-chips">
                    {availableCoupons.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        className="zc-coupon-chip"
                        onClick={() => applyCoupon(c.code)}
                      >
                        <strong>{c.code}</strong> &bull; {c.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Bill Summary */}
            <div className="zc-drawer-bill">
              <h4 className="zc-bill-heading">Bill Details</h4>
              <div className="zc-bill-row">
                <span>Items Total</span>
                <span>₹{itemTotal}</span>
              </div>
              <div className="zc-bill-row">
                <span>Delivery Fee</span>
                <span className={deliveryFee === 0 ? "zc-bill-free" : ""}>
                  {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="zc-bill-row">
                <span>Handling Fee</span>
                <span>₹3</span>
              </div>
              {couponDiscount > 0 && (
                <div className="zc-bill-row zc-bill-discount">
                  <span>Coupon Discount ({appliedCoupon?.code})</span>
                  <span>−₹{couponDiscount}</span>
                </div>
              )}
              <div className="zc-bill-divider" />
              <div className="zc-bill-row zc-bill-total">
                <strong>To Pay</strong>
                <strong>₹{finalPayable}</strong>
              </div>
            </div>
          </div>
        )}

        {/* Footer actions */}
        {items.length > 0 && (
          <div className="zc-drawer-footer">
            <button
              className="zc-drawer-checkout-btn"
              onClick={handleProceedCheckout}
              type="button"
            >
              <div className="zc-btn-left">
                <span className="zc-btn-amount">₹{finalPayable}</span>
                <span className="zc-btn-total-items">{totalItems} ITEMS</span>
              </div>
              <div className="zc-btn-right">
                <span>Proceed to Checkout</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

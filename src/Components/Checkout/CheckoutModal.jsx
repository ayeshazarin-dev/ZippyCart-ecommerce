import React, { useState } from "react";
import { useCart } from "../../context/CartContext";
import "./CheckoutModal.css";

export default function CheckoutModal() {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    items,
    itemTotal,
    deliveryFee,
    appliedCoupon,
    couponDiscount,
    finalPayable,
    selectedLocation,
    placeOrder,
  } = useCart();

  const [paymentMethod, setPaymentMethod] = useState("upi"); // "upi" | "gpay" | "card" | "cod"
  const [deliveryNote, setDeliveryNote] = useState("Leave at door / ring bell");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isCheckoutOpen) return null;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      placeOrder(paymentMethod, selectedLocation);
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <div className="zc-checkout-backdrop" onClick={() => setIsCheckoutOpen(false)}>
      <div className="zc-checkout-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="zc-checkout-header">
          <div className="zc-checkout-title-wrap">
            <span className="zc-checkout-bolt">⚡</span>
            <div>
              <h3 className="zc-checkout-title">10-Minute Rush Checkout</h3>
              <span className="zc-checkout-sub">Delivering to {selectedLocation.area}, {selectedLocation.city}</span>
            </div>
          </div>
          <button
            type="button"
            className="zc-checkout-close"
            onClick={() => setIsCheckoutOpen(false)}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handlePlaceOrder} className="zc-checkout-form">
          {/* Section 1: Address */}
          <div className="zc-checkout-section">
            <div className="zc-sec-head">
              <span className="zc-sec-num">1</span>
              <h4>Delivery Address</h4>
            </div>
            <div className="zc-address-card">
              <div className="zc-address-badge">{selectedLocation.tag}</div>
              <p className="zc-address-text">{selectedLocation.address}</p>
              <span className="zc-eta-speed">⚡ Estimated arrival in <strong>10 minutes</strong></span>
            </div>
          </div>

          {/* Section 2: Payment Method */}
          <div className="zc-checkout-section">
            <div className="zc-sec-head">
              <span className="zc-sec-num">2</span>
              <h4>Select Payment Method</h4>
            </div>

            <div className="zc-pay-options">
              <label className={`zc-pay-option ${paymentMethod === "upi" ? "zc-pay-selected" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="upi"
                  checked={paymentMethod === "upi"}
                  onChange={() => setPaymentMethod("upi")}
                />
                <div className="zc-pay-content">
                  <span className="zc-pay-icon">📱</span>
                  <div>
                    <strong>Instant UPI / QR Code</strong>
                    <span>Google Pay, PhonePe, Paytm, BHIM</span>
                  </div>
                </div>
              </label>

              <label className={`zc-pay-option ${paymentMethod === "card" ? "zc-pay-selected" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={() => setPaymentMethod("card")}
                />
                <div className="zc-pay-content">
                  <span className="zc-pay-icon">💳</span>
                  <div>
                    <strong>Credit / Debit Card</strong>
                    <span>Visa, Mastercard, RuPay, Amex</span>
                  </div>
                </div>
              </label>

              <label className={`zc-pay-option ${paymentMethod === "cod" ? "zc-pay-selected" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                <div className="zc-pay-content">
                  <span className="zc-pay-icon">💵</span>
                  <div>
                    <strong>Cash on Delivery</strong>
                    <span>Pay cash/UPI to delivery partner</span>
                  </div>
                </div>
              </label>
            </div>
          </div>

          {/* Section 3: Delivery Instruction */}
          <div className="zc-checkout-section">
            <div className="zc-sec-head">
              <span className="zc-sec-num">3</span>
              <h4>Delivery Instructions</h4>
            </div>
            <div className="zc-instr-chips">
              {["Leave at door", "Do not ring bell", "Call before arriving", "Leave with guard"].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`zc-instr-chip ${deliveryNote === opt ? "zc-instr-active" : ""}`}
                  onClick={() => setDeliveryNote(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Bill Overview */}
          <div className="zc-checkout-summary">
            <div className="zc-sum-row">
              <span>Items Subtotal ({items.length} items)</span>
              <span>₹{itemTotal}</span>
            </div>
            <div className="zc-sum-row">
              <span>Delivery Fee</span>
              <span className={deliveryFee === 0 ? "zc-free-txt" : ""}>
                {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
              </span>
            </div>
            {couponDiscount > 0 && (
              <div className="zc-sum-row zc-discount-txt">
                <span>Coupon Applied ({appliedCoupon?.code})</span>
                <span>−₹{couponDiscount}</span>
              </div>
            )}
            <div className="zc-sum-row">
              <span>Handling Charge</span>
              <span>₹3</span>
            </div>
            <div className="zc-sum-divider" />
            <div className="zc-sum-row zc-sum-total">
              <strong>Total Amount</strong>
              <strong>₹{finalPayable}</strong>
            </div>
          </div>

          {/* Place Order CTA */}
          <button
            type="submit"
            className="zc-place-order-btn"
            disabled={isSubmitting || items.length === 0}
          >
            {isSubmitting ? (
              <span>Confirming Order... ⏳</span>
            ) : (
              <>
                <span>Pay ₹{finalPayable} &bull; Place 10-Min Order 🚀</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

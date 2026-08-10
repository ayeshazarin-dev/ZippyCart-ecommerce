import React, { useState, useEffect } from "react";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import NavBar from "../NavBar/NavBar";
import Footer from "../Footer/Footer";
import "./OrderTracking.css";

const STEPS = [
  { id: 1, title: "Order Confirmed", sub: "Dark store is preparing your groceries", icon: "✓", time: "Just now" },
  { id: 2, title: "Packed & Quality Checked", sub: "All items sealed in temperature-safe bag", icon: "📦", time: "2 mins ago" },
  { id: 3, title: "Rider Out for Delivery", sub: "Rahul S. is zooming towards your doorstep", icon: "🛵", time: "On the way" },
  { id: 4, title: "Arrived at Doorstep", sub: "Please collect your fresh delivery", icon: "⚡", time: "10 mins" },
];

export default function OrderTracking() {
  const { activeOrder, setActiveOrder } = useCart();
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(2);
  const [secondsRemaining, setSecondsRemaining] = useState(480); // 8 mins

  // Auto-progress simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          setCurrentStep(4);
          return 0;
        }
        if (prev < 120) setCurrentStep(3);
        else if (prev < 300) setCurrentStep(2);
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const order = activeOrder || {
    orderId: "ZC-849201",
    totalAmount: 349,
    items: [
      { id: 1, name: "Amul Taaza Toned Milk", qty: "1 L", price: 60, emoji: "🥛" },
      { id: 3, name: "Britannia Good Day Butter Cookies", qty: "600 g", price: 130, emoji: "🍪" },
      { id: 9, name: "Vim Dishwash Gel Lemon", qty: "750 ml", price: 139, emoji: "🍋" },
    ],
    address: { area: "Sector 47", city: "Gurugram", pincode: "122018", address: "Tower B, Flat 402, Nirvana Country" },
    rider: { name: "Rahul Sharma", vehicle: "Electric Scooter (DL 3S CE 4821)", rating: "4.9 ★" },
  };

  return (
    <>
      <NavBar />
      <main className="zc-track-page">
        <div className="zc-track-container">
          {/* Header Card */}
          <div className="zc-track-head-card">
            <div className="zc-track-badge">
              <span className="zc-pulse-ring" />
              <span>LIVE DELIVERY IN PROGRESS</span>
            </div>

            <h1 className="zc-track-eta-title">
              Arriving in <span className="zc-track-timer-val">{formatTime(secondsRemaining)}</span> mins
            </h1>
            <p className="zc-track-order-id">Order ID: <strong>{order.orderId}</strong> &bull; {order.items.length} items</p>

            {/* Progress Bar */}
            <div className="zc-track-progress-bar">
              <div
                className="zc-track-progress-fill"
                style={{ width: `${(currentStep / 4) * 100}%` }}
              />
            </div>
          </div>

          <div className="zc-track-grid">
            {/* Left Column: Timeline + Map Simulation */}
            <div className="zc-track-left">
              {/* Map Preview */}
              <div className="zc-track-map-card">
                <div className="zc-map-header">
                  <span>📍 Dark Store (0.8 km away)</span>
                  <span>🏠 Your Doorstep</span>
                </div>
                <div className="zc-map-route">
                  <div className="zc-route-line" />
                  <div className="zc-rider-marker" style={{ left: `${Math.min(90, (currentStep / 4) * 100)}%` }}>
                    <span className="zc-rider-icon">🛵</span>
                    <span className="zc-rider-label">Rahul is 3 mins away</span>
                  </div>
                </div>
              </div>

              {/* Steps timeline */}
              <div className="zc-track-timeline">
                <h3 className="zc-timeline-title">Delivery Status</h3>
                {STEPS.map((step) => {
                  const isDone = step.id <= currentStep;
                  const isCurrent = step.id === currentStep;

                  return (
                    <div
                      key={step.id}
                      className={`zc-timeline-step ${isDone ? "zc-step-done" : ""} ${
                        isCurrent ? "zc-step-active" : ""
                      }`}
                    >
                      <div className="zc-step-node">
                        <span className="zc-node-icon">{isDone ? step.icon : step.id}</span>
                      </div>
                      <div className="zc-step-content">
                        <div className="zc-step-title-row">
                          <strong>{step.title}</strong>
                          <span className="zc-step-time">{step.time}</span>
                        </div>
                        <p className="zc-step-sub">{step.sub}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Rider Contact + Items */}
            <div className="zc-track-right">
              {/* Rider Card */}
              <div className="zc-rider-card">
                <div className="zc-rider-avatar">
                  <span>👨‍🚀</span>
                </div>
                <div className="zc-rider-info">
                  <h4 className="zc-rider-name">{order.rider.name}</h4>
                  <span className="zc-rider-vehicle">{order.rider.vehicle}</span>
                  <span className="zc-rider-rating">{order.rider.rating}</span>
                </div>
                <div className="zc-rider-actions">
                  <button type="button" className="zc-rider-btn zc-btn-call">
                    📞 Call
                  </button>
                </div>
              </div>

              {/* Delivery Address */}
              <div className="zc-track-addr-card">
                <h4 className="zc-addr-heading">Delivery Address</h4>
                <p className="zc-addr-text">
                  <strong>{order.address.area}, {order.address.city}</strong><br />
                  {order.address.address}
                </p>
              </div>

              {/* Items Summary */}
              <div className="zc-track-items-card">
                <h4 className="zc-items-heading">Items in this Order ({order.items.length})</h4>
                <div className="zc-track-items-list">
                  {order.items.map((i, idx) => (
                    <div key={idx} className="zc-track-item-row">
                      <span className="zc-item-emoji">{i.emoji || "📦"}</span>
                      <div className="zc-item-title-col">
                        <strong>{i.name}</strong>
                        <span>{i.qty}</span>
                      </div>
                      <strong className="zc-item-price">₹{i.price * (i.qty || 1)}</strong>
                    </div>
                  ))}
                </div>
                <div className="zc-track-bill-row">
                  <span>Total Paid</span>
                  <strong>₹{order.totalAmount}</strong>
                </div>
              </div>

              <button
                type="button"
                className="zc-track-home-btn"
                onClick={() => navigate("/")}
              >
                Back to Shopping
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

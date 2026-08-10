import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

import Logo from "../Logo/Logo";

export default function Login() {
  const navigate = useNavigate();
  const [step, setStep] = useState("phone"); // "phone" | "otp"
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (phone.length === 10) setStep("otp");
  };

  const handleVerify = (e) => {
    e.preventDefault();
    // hook up real verification here
  };

  const handleClose = () => {
    navigate("/");
  };

  return (
    <div className="zc-modal-overlay" onClick={handleClose}>
      <div className="zc-modal" onClick={(e) => e.stopPropagation()}>
        <button className="zc-modal-close" onClick={handleClose} type="button" aria-label="Close">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        <div className="zc-modal-brand">
          <Logo size="medium" theme="light" showTagline={true} />
        </div>

        {step === "phone" ? (
          <>
            <h2 className="zc-modal-title">Login or Sign up</h2>
            <p className="zc-modal-sub">Get fast delivery, exclusive deals & order tracking</p>

            <form onSubmit={handleSendOtp}>
              <label className="zc-modal-label">Mobile Number</label>
              <div className="zc-modal-phone-group">
                <span className="zc-modal-cc">+91</span>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="Enter mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  className="zc-modal-input"
                  required
                />
              </div>
              <button type="submit" className="zc-modal-submit" disabled={phone.length !== 10}>
                Continue
              </button>
            </form>

            <p className="zc-modal-terms">
              By continuing, you agree to our <a href="#">Terms of Use</a> & <a href="#">Privacy Policy</a>
            </p>
          </>
        ) : (
          <>
            <h2 className="zc-modal-title">Verify OTP</h2>
            <p className="zc-modal-sub">
              Sent to +91 {phone} · <button type="button" className="zc-modal-edit" onClick={() => setStep("phone")}>Edit</button>
            </p>

            <form onSubmit={handleVerify}>
              <label className="zc-modal-label">Enter OTP</label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="6-digit code"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                className="zc-modal-input zc-modal-otp-input"
                required
              />
              <button type="submit" className="zc-modal-submit" disabled={otp.length !== 6}>
                Verify & Continue
              </button>
            </form>

            <p className="zc-modal-resend">
              Didn't receive code? <button type="button">Resend OTP</button>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
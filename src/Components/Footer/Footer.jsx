import React from "react";
import Logo from "../Logo/Logo";
import "./Footer.css";

const COMPANY_LINKS = [
  "Home",
  "Delivery Areas",
  "Careers",
  "Customer Support",
  "Press",
  "Zip Blog",
  "ZippyCart Recipes",
  "Bestsellers",
];

const LEGAL_LINKS = [
  "Privacy Policy",
  "Terms of Use",
  "Responsible Disclosure Policy",
  "Sell on ZippyCart",
  "Deliver with ZippyCart",
  "Franchise with ZippyCart",
  "Investor Relations",
];

const SOCIALS = [
  {
    label: "Instagram",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "X",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M5 4.5 19 19.5M19 4.5 5 19.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M14 21v-7h2.4l.4-3H14V9.2c0-.9.3-1.5 1.6-1.5H17V5.1C16.6 5 15.7 5 14.6 5c-2.2 0-3.7 1.3-3.7 3.8V11H8.5v3H11v7h3Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M7.8 10.2v6.3M7.8 7.6v.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M11.5 16.5v-3.6c0-1.3.9-2.2 2-2.2s1.9.9 1.9 2.2v3.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="zc-footer">
      <div className="container-fluid px-3 px-lg-5 py-5">
        <div className="row gy-4">
          {/* Brand column */}
          <div className="col-12 col-lg-3">
            <div className="zc-footer-logo">
              <Logo theme="light" size="medium" showTagline={true} />
            </div>

            <div className="zc-footer-socials d-flex gap-3 mt-3">
              {SOCIALS.map((s) => (
                <a key={s.label} href="#" aria-label={s.label} className="zc-social-icon">
                  {s.icon}
                </a>
              ))}
            </div>

            <p className="zc-footer-copy mt-3 mb-1">© {year} ZippyCart Commerce Private Limited</p>
            <p className="zc-footer-license mb-0">FSSAI Lic No: 10024099001234</p>
          </div>

          {/* Company links */}
          <div className="col-6 col-lg-3">
            <ul className="zc-footer-links list-unstyled mb-0">
              {COMPANY_LINKS.map((l) => (
                <li key={l}>
                  <a href="#">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal / business links */}
          <div className="col-6 col-lg-3">
            <ul className="zc-footer-links list-unstyled mb-0">
              {LEGAL_LINKS.map((l) => (
                <li key={l}>
                  <a href="#">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Download app */}
          <div className="col-12 col-lg-3">
            <p className="zc-footer-heading">Download App</p>
            <div className="d-flex flex-column gap-2 zc-store-btns">
              <a href="#" className="zc-store-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M4 3.5v17l13-8.5-13-8.5Z" fill="url(#zc-play-grad)" />
                  <defs>
                    <linearGradient id="zc-play-grad" x1="4" y1="3.5" x2="17" y2="12" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#5B2EFF" />
                      <stop offset="1" stopColor="#FF5E3A" />
                    </linearGradient>
                  </defs>
                </svg>
                <span>
                  Get it on <strong>Play Store</strong>
                </span>
              </a>
              <a href="#" className="zc-store-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M16.4 12.6c0-2.2 1.8-3.2 1.9-3.3-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.6.8-3.3.8-.7 0-1.7-.8-2.9-.8-1.5 0-2.9.9-3.6 2.2-1.6 2.7-.4 6.7 1.1 8.9.7 1.1 1.6 2.3 2.8 2.3 1.1 0 1.5-.7 2.9-.7s1.7.7 2.9.7c1.2 0 2-1.1 2.7-2.2.9-1.3 1.2-2.5 1.2-2.6-.1 0-2.4-.9-2.5-3.6ZM14.3 6c.6-.7 1-1.7.9-2.7-.9.1-1.9.6-2.5 1.3-.6.6-1 1.6-.9 2.6.9.1 1.9-.5 2.5-1.2Z"
                    fill="currentColor"
                  />
                </svg>
                <span>
                  Get it on <strong>App Store</strong>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

    </footer>
  );
}
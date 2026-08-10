import React from "react";
import "./Logo.css";

export default function Logo({
  variant = "compact",
  theme = "dark",
  size = "medium",
  showTagline = false,
}) {
  return (
    <div className={`zc-logo-root zc-logo--${theme} zc-logo--${size}`}>
      <div className="zc-logo-badge">
        <svg
          viewBox="8 6 32 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="zc-logo-icon-svg"
        >
          <path
            d="M16 18c0-4.4 3.6-8 8-8s8 3.6 8 8"
            stroke="#7E9362"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          <circle cx="19" cy="16" r="4.2" fill="#5B6E41" />
          <circle cx="28" cy="15" r="3.8" fill="#A3B18A" />
          <path d="M22 9c-2 0-3.5 2-2.5 5h5c1-3-1-5-2.5-5z" fill="#D4DFCA" />

          <path
            d="M10 20h28l-3.5 17a3 3 0 0 1-3 2.5H16.5a3 3 0 0 1-3-2.5L10 20z"
            fill={theme === "dark" ? "#FFFFFF" : "#18181B"}
          />

          <line
            x1="16"
            y1="21"
            x2="18"
            y2="38"
            stroke={theme === "dark" ? "#5B6E41" : "#A3B18A"}
            strokeWidth="1.8"
          />
          <line
            x1="24"
            y1="21"
            x2="24"
            y2="38"
            stroke={theme === "dark" ? "#5B6E41" : "#A3B18A"}
            strokeWidth="1.8"
          />
          <line
            x1="32"
            y1="21"
            x2="30"
            y2="38"
            stroke={theme === "dark" ? "#5B6E41" : "#A3B18A"}
            strokeWidth="1.8"
          />
        </svg>
      </div>

      <div className="zc-logo-text-group">
        <div className="zc-logo-title">
          <span className="zc-logo-zippy">Zippy</span>
          <span className="zc-logo-cart">Cart</span>
        </div>
        {(showTagline || variant === "full") && (
          <span className="zc-logo-sub">Premium store to door</span>
        )}
      </div>
    </div>
  );
}

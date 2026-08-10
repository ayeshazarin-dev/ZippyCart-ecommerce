import React, { useState, useEffect } from "react";
import "./TopFlashBanner.css";

export default function TopFlashBanner() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 44,
    seconds: 18,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 3, minutes: 0, seconds: 0 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const format = (n) => String(n).padStart(2, "0");

  return (
    <aside className="zc-flash-bar" aria-label="Flash Sale Countdown">
      <div className="zc-flash-inner">
        <div className="zc-flash-badge">
          <span className="zc-flash-fire">⚡</span>
          <span>MIDNIGHT FLASH SALE</span>
        </div>

        <div className="zc-flash-msg">
          Get <strong>Flat 50% OFF</strong> on all items &bull; Code: <strong>ZIPPY50</strong>
        </div>

        <div className="zc-flash-timer">
          <span className="zc-timer-label">Ends in:</span>
          <div className="zc-timer-digits">
            <span className="zc-digit-box">{format(timeLeft.hours)}</span>
            <span className="zc-timer-sep">:</span>
            <span className="zc-digit-box">{format(timeLeft.minutes)}</span>
            <span className="zc-timer-sep">:</span>
            <span className="zc-digit-box">{format(timeLeft.seconds)}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

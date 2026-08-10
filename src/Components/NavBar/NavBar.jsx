import { useState, useRef, useEffect } from "react";
import "./NavBar.css";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import Logo from "../Logo/Logo";
import SearchDropdown from "../SearchDropdown/SearchDropdown";

export default function NavBar() {
    const [query, setQuery] = useState("");
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const [currency, setCurrency] = useState("USD");
    const [showCurrencyMenu, setShowCurrencyMenu] = useState(false);

    const searchRef = useRef(null);
    const navigate = useNavigate();

    const {
        totalItems,
        setIsCartDrawerOpen,
        setIsLocationModalOpen,
        selectedLocation,
        wishlist,
        setIsWishlistOpen,
    } = useCart();

    // Close search dropdown on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setIsSearchFocused(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <header className="zc-header-root">
            {/* Top micro border */}
            <div className="zc-header-top-stripe" />

            <nav className="zc-header-nav">
                <div className="zc-header-container">

                    {/* Left section: Hamburger Menu + Logo */}
                    <div className="zc-header-left">
                        <button
                            className="zc-hamburger-btn"
                            type="button"
                            onClick={() => setIsLocationModalOpen(true)}
                            aria-label="Toggle menu"
                            title="Location & Menu"
                        >
                            <span className="zc-hamburger-line" />
                            <span className="zc-hamburger-line" />
                            <span className="zc-hamburger-line" />
                        </button>

                        <Link className="zc-nav-brand-link" to="/">
                            <Logo size="medium" theme="light" />
                        </Link>
                    </div>

                    {/* Center section: Pill Search Bar */}
                    <div className="zc-search-col" ref={searchRef}>
                        <div className="zc-pill-search">
                            <input
                                type="text"
                                className="zc-pill-search-input"
                                placeholder="Search your product..."
                                value={query}
                                onChange={(e) => {
                                    setQuery(e.target.value);
                                    setIsSearchFocused(true);
                                }}
                                onFocus={() => setIsSearchFocused(true)}
                            />

                            <button
                                type="button"
                                className="zc-pill-search-btn"
                                aria-label="Search"
                            >
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                                    <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.2" />
                                    <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                                </svg>
                            </button>
                        </div>

                        {/* Live Instant Search Dropdown */}
                        {isSearchFocused && query && (
                            <SearchDropdown
                                query={query}
                                onClose={() => setIsSearchFocused(false)}
                            />
                        )}
                    </div>

                    {/* Right section: Currency, Language, Cart, Profile */}
                    <div className="zc-header-right">

                        {/* Currency Pill */}
                        <div className="zc-currency-wrap">
                            {/* <button
                className="zc-pill-btn zc-currency-btn"
                type="button"
                onClick={() => setShowCurrencyMenu((prev) => !prev)}
              >
                <span>{currency === "USD" ? "$ USD" : "₹ INR"}</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="zc-caret-icon">
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button> */}

                            {showCurrencyMenu && (
                                <div className="zc-currency-dropdown">
                                    <button
                                        type="button"
                                        className={`zc-curr-item ${currency === "USD" ? "zc-curr-active" : ""}`}
                                        onClick={() => { setCurrency("USD"); setShowCurrencyMenu(false); }}
                                    >
                                        $ USD (US Dollar)
                                    </button>
                                    <button
                                        type="button"
                                        className={`zc-curr-item ${currency === "INR" ? "zc-curr-active" : ""}`}
                                        onClick={() => { setCurrency("INR"); setShowCurrencyMenu(false); }}
                                    >
                                        ₹ INR (Indian Rupee)
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Language Pill */}
                        {/* <button className="zc-pill-btn zc-lang-btn" type="button">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                                <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M2.5 12h19M12 2.5a14 14 0 0 1 0 19M12 2.5a14 14 0 0 0 0 19" stroke="currentColor" strokeWidth="1.8" />
                            </svg>
                            <span>English</span>
                        </button> */}

                        {/* Wishlist Pill */}
                        <button
                            className="zc-cart-pill-btn zc-wishlist-pill-btn"
                            type="button"
                            onClick={() => setIsWishlistOpen(true)}
                            title="View Wishlist"
                            aria-label="View Wishlist"
                        >
                            {/* <span className="zc-cart-pill-label">Wishlist</span> */}
                            <div className="zc-cart-pill-icon-wrap">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill={wishlist.length > 0 ? "#5B6E41" : "none"}>
                                    <path
                                        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                                        stroke="#18181B"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                                {wishlist.length > 0 && (
                                    <span className="zc-cart-pill-badge">{wishlist.length}</span>
                                )}
                            </div>
                        </button>

                        {/* Cart Pill */}
                        <button
                            className="zc-cart-pill-btn"
                            type="button"
                            onClick={() => setIsCartDrawerOpen(true)}
                            title="View Cart"
                            aria-label="View Cart"
                        >
                            {/* <span className="zc-cart-pill-label">Cart</span> */}
                            <div className="zc-cart-pill-icon-wrap">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                    <path
                                        d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0"
                                        stroke="#18181B"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                                {totalItems > 0 && (
                                    <span className="zc-cart-pill-badge">{totalItems}</span>
                                )}
                            </div>
                        </button>

                        {/* User Avatar Circle */}
                        <button
                            className="zc-user-avatar-btn"
                            type="button"
                            onClick={() => navigate("/login")}
                            title="User Account"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80"
                                alt="User Profile"
                                className="zc-avatar-img"
                            />
                        </button>

                    </div>
                </div>
            </nav>
        </header>
    );
}
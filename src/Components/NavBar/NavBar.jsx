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
            <div className="zc-header-top-stripe" />

            <nav className="zc-header-nav">
                <div className="zc-header-container">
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

                        {isSearchFocused && query && (
                            <SearchDropdown
                                query={query}
                                onClose={() => setIsSearchFocused(false)}
                            />
                        )}
                    </div>

                    <div className="zc-header-right">
                        <div className="zc-currency-wrap">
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

                        <button
                            className="zc-cart-pill-btn zc-wishlist-pill-btn"
                            type="button"
                            onClick={() => setIsWishlistOpen(true)}
                            title="View Wishlist"
                            aria-label="View Wishlist"
                        >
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

                        <button
                            className="zc-cart-pill-btn"
                            type="button"
                            onClick={() => setIsCartDrawerOpen(true)}
                            title="View Cart"
                            aria-label="View Cart"
                        >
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
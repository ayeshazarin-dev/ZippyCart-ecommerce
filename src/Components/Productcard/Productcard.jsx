import React from "react";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./Productcard.css";

export default function Productcard({
  id,
  name = "Product Name",
  qty = "1 pc",
  price = 49,
  mrp = null,
  discount = null,
  deliveryTime = "10 mins",
  emoji = "📦",
  image = null,
  gradient = "linear-gradient(135deg, #f4f1ff, #e6e2f7)",
  isVeg = true,
}) {
  const { items, addToCart, updateQty, toggleWishlist, isWishlisted } = useCart();
  const navigate = useNavigate();

  const cartItem = items.find((i) => i.id === id);
  const count = cartItem ? cartItem.qty : 0;
  const wishlisted = isWishlisted(id);

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart({ id, name, qty, price, mrp, discount, emoji, image, gradient, isVeg });
  };

  const handleIncrement = (e) => {
    e.stopPropagation();
    updateQty(id, count + 1);
  };

  const handleDecrement = (e) => {
    e.stopPropagation();
    updateQty(id, count - 1);
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist({ id, name, qty, price, mrp, discount, emoji, image, gradient, isVeg });
  };

  return (
    <div className="zc-pcard" onClick={() => navigate(`/product/${id}`)}>
      {/* Discount Badge */}
      {discount && <span className="zc-pcard-badge">{discount}</span>}

      {/* Wishlist Button with React SVG icon */}
      <button
        type="button"
        className={`zc-pcard-heart ${wishlisted ? "zc-heart-active" : ""}`}
        onClick={handleWishlist}
        aria-label="Save to Wishlist"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={wishlisted ? "#5B6E41" : "none"}
          stroke={wishlisted ? "#5B6E41" : "#71717A"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>

      {/* Product Image Wrap */}
      <div className="zc-pcard-img-wrap" style={!image ? { background: gradient } : {}}>
        {image ? (
          <img src={image} alt={name} className="zc-pcard-img" loading="lazy" />
        ) : (
          <div className="zc-pcard-emoji">{emoji}</div>
        )}

        {/* Veg badge on bottom left of image */}
        {isVeg && (
          <span className="zc-veg-badge" title="100% Vegetarian">
            <span className="zc-veg-dot" />
          </span>
        )}
      </div>

      <span className="zc-pcard-eta">⚡ {deliveryTime}</span>

      <h3 className="zc-pcard-name">{name}</h3>
      <span className="zc-pcard-qty">{qty}</span>

      <div className="zc-pcard-bottom">
        <div className="zc-pcard-price">
          <span className="zc-pcard-price-now">₹{price}</span>
          {mrp && <span className="zc-pcard-price-mrp">₹{mrp}</span>}
        </div>

        {count === 0 ? (
          <button className="zc-pcard-add" type="button" onClick={handleAdd}>
            ADD
          </button>
        ) : (
          <div className="zc-pcard-stepper" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={handleDecrement}>
              −
            </button>
            <span>{count}</span>
            <button type="button" onClick={handleIncrement}>
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
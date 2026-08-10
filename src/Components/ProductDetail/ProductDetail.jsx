import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import products from "../../data/products";
import Productcard from "../Productcard/Productcard";
import NavBar from "../NavBar/NavBar";
import Footer from "../Footer/Footer";
import "./ProductDetail.css";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { items, addToCart, updateQty } = useCart();

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <>
        <NavBar />
        <main className="zc-pd-page">
          <div className="zc-pd-not-found">
            <div className="zc-pd-not-found-icon">🔍</div>
            <h2>Product Not Found</h2>
            <p>Sorry, we couldn't find the product you're looking for.</p>
            <button className="zc-pd-back-btn" onClick={() => navigate("/")} type="button">
              Back to Home
            </button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const cartItem = items.find((i) => i.id === product.id);
  const count = cartItem ? cartItem.qty : 0;

  const handleAdd = () => {
    addToCart({
      id: product.id,
      name: product.name,
      qty: product.qty,
      price: product.price,
      mrp: product.mrp,
      discount: product.discount,
      emoji: product.emoji,
      gradient: product.gradient,
    });
  };

  // Get related products (same category, different product)
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const nutritionData = [
    { label: "Energy", value: "65 kcal" },
    { label: "Protein", value: "3.2 g" },
    { label: "Carbs", value: "8.5 g" },
    { label: "Fat", value: "2.1 g" },
    { label: "Fibre", value: "1.4 g" },
  ];

  return (
    <>
      <NavBar />
      <main className="zc-pd-page">
        <div className="zc-pd-container">
          {/* Breadcrumb */}
          <nav className="zc-pd-breadcrumb">
            <button type="button" onClick={() => navigate("/")}>Home</button>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="zc-pd-breadcrumb-cat">{product.category.charAt(0).toUpperCase() + product.category.slice(1)}</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{product.name}</span>
          </nav>

          {/* Product main section */}
          <div className="zc-pd-main">
            {/* Image */}
            <div className="zc-pd-image-wrap">
              {product.discount && (
                <span className="zc-pd-badge">{product.discount}</span>
              )}
              <div className="zc-pd-image" style={!product.image ? { background: product.gradient } : {}}>
                {product.image ? (
                  <img src={product.image} alt={product.name} className="zc-pd-photo" />
                ) : (
                  <span className="zc-pd-emoji">{product.emoji}</span>
                )}
              </div>
            </div>

            {/* Info */}
            <div className="zc-pd-info">
              <div className="zc-pd-delivery-tag">
                <span className="zc-pd-pulse-dot" />
                <span>Delivery in <strong>10 minutes</strong></span>
              </div>

              <h1 className="zc-pd-title">{product.name}</h1>
              <span className="zc-pd-qty">{product.qty}</span>

              <div className="zc-pd-pricing">
                <span className="zc-pd-price">₹{product.price}</span>
                {product.mrp && (
                  <>
                    <span className="zc-pd-mrp">₹{product.mrp}</span>
                    <span className="zc-pd-save">
                      You save ₹{product.mrp - product.price}
                    </span>
                  </>
                )}
              </div>

              <p className="zc-pd-description">{product.description}</p>

              {/* Add to cart actions */}
              <div className="zc-pd-actions">
                {count === 0 ? (
                  <button className="zc-pd-add-btn" type="button" onClick={handleAdd}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M3 4h2l2.4 12.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Add to Cart
                  </button>
                ) : (
                  <div className="zc-pd-stepper">
                    <button type="button" onClick={() => updateQty(product.id, count - 1)}>−</button>
                    <span>{count}</span>
                    <button type="button" onClick={() => updateQty(product.id, count + 1)}>+</button>
                  </div>
                )}
                <button className="zc-pd-buy-btn" type="button" onClick={() => { handleAdd(); navigate("/cart"); }}>
                  Buy Now
                </button>
              </div>

              {/* Nutrition info */}
              <div className="zc-pd-nutrition">
                <h3 className="zc-pd-nutrition-title">Nutritional Info (per 100g)</h3>
                <div className="zc-pd-nutrition-grid">
                  {nutritionData.map((n) => (
                    <div className="zc-pd-nutrition-item" key={n.label}>
                      <span className="zc-pd-nutrition-val">{n.value}</span>
                      <span className="zc-pd-nutrition-label">{n.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Related products */}
          {related.length > 0 && (
            <section className="zc-pd-related">
              <h2 className="zc-pd-related-title">
                You May Also <span className="zc-pd-related-accent">Like</span>
              </h2>
              <div className="zc-pd-related-grid">
                {related.map((p) => (
                  <Productcard key={p.id} {...p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

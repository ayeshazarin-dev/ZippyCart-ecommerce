import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";

import HomePage from "./Components/HomePage/Homepage";
import Login from "./Components/Login/Login";
import CartPage from "./Components/CartPage/CartPage";
import ProductDetail from "./Components/ProductDetail/ProductDetail";
import CategoryPage from "./Components/CategoryPage/CategoryPage";
import OrderTracking from "./Components/OrderTracking/OrderTracking";
import CartDrawer from "./Components/CartDrawer/CartDrawer";
import LocationModal from "./Components/LocationModal/LocationModal";
import CheckoutModal from "./Components/Checkout/CheckoutModal";
import WishlistModal from "./Components/Wishlist/WishlistModal";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="zc-app">
          {/* Core Routes */}
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/category/:key" element={<CategoryPage />} />
            <Route path="/tracking" element={<OrderTracking />} />
          </Routes>

          {/* Interactive Global Drawers & Modals */}
          <CartDrawer />
          <LocationModal />
          <CheckoutModal />
          <WishlistModal />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
import React, { createContext, useContext, useReducer, useState, useEffect, useMemo } from "react";

const CartContext = createContext(null);

const AVAILABLE_COUPONS = [
  { code: "ZIPPY60", discountPercent: 60, maxDiscount: 120, minOrder: 199, label: "60% OFF up to ₹120 on orders above ₹199" },
  { code: "FREESHIP", discountPercent: 0, freeShipping: true, minOrder: 99, label: "FREE Delivery on orders above ₹99" },
  { code: "FLAT50", flatDiscount: 50, minOrder: 299, label: "Flat ₹50 OFF on orders above ₹299" },
  { code: "SUPERDEAL", discountPercent: 20, maxDiscount: 100, minOrder: 149, label: "20% OFF on all grocery items" },
];

/* ---- Reducer ---- */
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.find((i) => i.id === action.payload.id);
      if (existing) {
        return state.map((i) =>
          i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...state, { ...action.payload, qty: 1 }];
    }

    case "REMOVE_ITEM":
      return state.filter((i) => i.id !== action.payload);

    case "UPDATE_QTY": {
      if (action.payload.qty <= 0) {
        return state.filter((i) => i.id !== action.payload.id);
      }
      return state.map((i) =>
        i.id === action.payload.id ? { ...i, qty: action.payload.qty } : i
      );
    }

    case "CLEAR_CART":
      return [];

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, []);
  
  // UI state modals & drawers
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  // Delivery Location
  const [selectedLocation, setSelectedLocation] = useState({
    area: "Sector 47",
    city: "Gurugram",
    pincode: "122018",
    tag: "Home",
    address: "Tower B, Flat 402, Nirvana Country, Sector 47",
  });

  // Wishlist
  const [wishlist, setWishlist] = useState([]);

  // Active coupon
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");

  // Orders and Tracking
  const [activeOrder, setActiveOrder] = useState(null);
  const [orderHistory, setOrderHistory] = useState([]);

  // Toast notifications
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const addToCart = (product) => {
    dispatch({ type: "ADD_ITEM", payload: product });
    showToast(`Added "${product.name}" to cart! 🛒`);
  };

  const removeFromCart = (id) => {
    dispatch({ type: "REMOVE_ITEM", payload: id });
  };

  const updateQty = (id, qty) => {
    dispatch({ type: "UPDATE_QTY", payload: { id, qty } });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
    setAppliedCoupon(null);
  };

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        showToast(`Removed from Wishlist`, "info");
        return prev.filter((item) => item.id !== product.id);
      } else {
        showToast(`Saved to Wishlist!`);
        return [...prev, product];
      }
    });
  };

  const isWishlisted = (id) => wishlist.some((item) => item.id === id);

  const totalItems = useMemo(
    () => items.reduce((sum, i) => sum + i.qty, 0),
    [items]
  );

  const itemTotal = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.qty, 0),
    [items]
  );

  const originalTotal = useMemo(
    () => items.reduce((sum, i) => sum + (i.mrp || i.price) * i.qty, 0),
    [items]
  );

  const productSavings = Math.max(0, originalTotal - itemTotal);

  // Free delivery threshold is ₹199 (or if FREESHIP coupon is applied)
  const isFreeDelivery = itemTotal >= 199 || (appliedCoupon && appliedCoupon.freeShipping && itemTotal >= appliedCoupon.minOrder);
  const deliveryFee = items.length === 0 ? 0 : (isFreeDelivery ? 0 : 25);
  const freeDeliveryShortfall = Math.max(0, 199 - itemTotal);

  // Calculate coupon discount
  const couponDiscount = useMemo(() => {
    if (!appliedCoupon || itemTotal < appliedCoupon.minOrder) return 0;
    if (appliedCoupon.flatDiscount) return appliedCoupon.flatDiscount;
    if (appliedCoupon.discountPercent) {
      const discount = Math.round((itemTotal * appliedCoupon.discountPercent) / 100);
      return appliedCoupon.maxDiscount ? Math.min(discount, appliedCoupon.maxDiscount) : discount;
    }
    return 0;
  }, [appliedCoupon, itemTotal]);

  const finalPayable = Math.max(0, itemTotal - couponDiscount + deliveryFee + (items.length > 0 ? 3 : 0)); // ₹3 handling charge

  const applyCoupon = (code) => {
    setCouponError("");
    const coupon = AVAILABLE_COUPONS.find((c) => c.code.toUpperCase() === code.trim().toUpperCase());
    if (!coupon) {
      setCouponError("Invalid coupon code. Try ZIPPY60 or FREESHIP");
      return false;
    }
    if (itemTotal < coupon.minOrder) {
      setCouponError(`Add items worth ₹${coupon.minOrder - itemTotal} more to apply this coupon.`);
      return false;
    }
    setAppliedCoupon(coupon);
    showToast(`Coupon "${coupon.code}" applied successfully! 🎉`);
    return true;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponError("");
    showToast("Coupon removed", "info");
  };

  // Place order
  const placeOrder = (paymentMethod, deliveryAddress) => {
    const newOrder = {
      orderId: `ZC-${Math.floor(100000 + Math.random() * 900000)}`,
      items: [...items],
      totalAmount: finalPayable,
      itemTotal,
      couponDiscount,
      productSavings,
      deliveryFee,
      paymentMethod,
      address: deliveryAddress || selectedLocation,
      placedAt: new Date().toISOString(),
      estimatedDeliveryMinutes: 10,
      rider: {
        name: "Rahul Sharma",
        vehicle: "Electric Scooter (DL 3S CE 4821)",
        phone: "+91 98765 43210",
        rating: "4.9 ★ (1,240 orders)",
      },
    };

    setActiveOrder(newOrder);
    setOrderHistory((prev) => [newOrder, ...prev]);
    clearCart();
    setIsCheckoutOpen(false);
    showToast("Order placed successfully! 🛵 Delivery in 10 mins");
    return newOrder;
  };

  const value = useMemo(
    () => ({
      items,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      totalItems,
      itemTotal,
      originalTotal,
      productSavings,
      deliveryFee,
      isFreeDelivery,
      freeDeliveryShortfall,
      appliedCoupon,
      couponDiscount,
      couponError,
      applyCoupon,
      removeCoupon,
      availableCoupons: AVAILABLE_COUPONS,
      finalPayable,
      isCartDrawerOpen,
      setIsCartDrawerOpen,
      isLocationModalOpen,
      setIsLocationModalOpen,
      isCheckoutOpen,
      setIsCheckoutOpen,
      isWishlistOpen,
      setIsWishlistOpen,
      selectedLocation,
      setSelectedLocation,
      wishlist,
      toggleWishlist,
      isWishlisted,
      activeOrder,
      setActiveOrder,
      orderHistory,
      placeOrder,
      toast,
      showToast,
    }),
    [
      items,
      totalItems,
      itemTotal,
      originalTotal,
      productSavings,
      deliveryFee,
      isFreeDelivery,
      freeDeliveryShortfall,
      appliedCoupon,
      couponDiscount,
      couponError,
      finalPayable,
      isCartDrawerOpen,
      isLocationModalOpen,
      isCheckoutOpen,
      isWishlistOpen,
      selectedLocation,
      wishlist,
      activeOrder,
      orderHistory,
      toast,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}

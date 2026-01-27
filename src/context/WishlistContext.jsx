import { createContext, useContext, useState, useEffect } from "react";

// Create Wishlist Context
const WishlistContext = createContext();

// Custom hook
export const useWishlist = () => useContext(WishlistContext);

// Provider
export const WishlistProvider = ({ children }) => {
  // Initialize wishlist from localStorage, or empty array
  const [wishlistItems, setWishlistItems] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("wishlist");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  // Persist wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  // Add to wishlist (top of the list)
  const addToWishlist = (course) => {
    const exists = wishlistItems.find((item) => item.id === course.id);
    if (!exists) {
      setWishlistItems([course, ...wishlistItems]);
    }
  };

  // Remove from wishlist
  const removeFromWishlist = (courseId) => {
    setWishlistItems(wishlistItems.filter((item) => item.id !== courseId));
  };

  // Price in USD
  const subtotalUSD = wishlistItems.reduce((sum, item) => {
    const priceINR = Number(item.price.toString().replace(/[^\d.]/g, ""));
    const priceUSD = priceINR * 0.012;
    return sum + (isNaN(priceUSD) ? 0 : priceUSD);
  }, 0);

  // Format USD
  const formatUSD = (amount) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
      amount
    );

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        addToWishlist,
        removeFromWishlist,
        subtotalUSD,
        formatUSD,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

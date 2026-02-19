import { createContext, useContext, useEffect, useState, useMemo } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  // Initialize state directly from localStorage to avoid the "empty cart" flicker on refresh
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("Smartcart_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Sync cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("Smartcart_cart", JSON.stringify(cart));
  }, [cart]);

  // Add Product to Cart
  const addToCart = (product) => {
    setCart((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  // Remove specific item
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Update Quantity (Combined logic for inc/dec)
  const updateQty = (id, amount) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + amount } : item
        )
        .filter((item) => item.qty > 0) // Automatically removes item if qty hits 0
    );
  };

  const clearCart = () => setCart([]);

  // Memoized Calculations - Only re-run if the 'cart' array changes
  const { totalPrice, totalItems } = useMemo(() => {
    const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const count = cart.reduce((acc, item) => acc + item.qty, 0);
    return { totalPrice: total, totalItems: count };
  }, [cart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        totalPrice,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
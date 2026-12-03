import { createContext, useCallback, useContext, useMemo, useState } from "react";

const StoreContext = createContext(null);

const FREE_SHIPPING_THRESHOLD = 500;
const FLAT_SHIPPING_FEE = 45;

export function StoreProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, tone = "success") => {
    setToast({ id: Date.now(), message, tone });
    window.clearTimeout(window.__furniToastTimer);
    window.__furniToastTimer = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const addToCart = useCallback(
    (product, quantity = 1) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        const maxStock = product.stock ?? 20;
        if (existing) {
          const nextQty = Math.min(existing.quantity + quantity, maxStock);
          return prev.map((item) =>
            item.id === product.id ? { ...item, quantity: nextQty } : item,
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            slug: product.slug,
            name: product.name,
            categoryName: product.categoryName,
            price: Number(product.price),
            imageUrl: product.imageUrl,
            tone: product.tone || "sand",
            stock: maxStock,
            quantity: Math.min(quantity, maxStock),
          },
        ];
      });
      showToast(`Added ${product.name} to your bag`);
    },
    [showToast],
  );

  const updateQuantity = useCallback((productId, quantity) => {
    setCart((prev) => {
      if (quantity <= 0) {
        return prev.filter((item) => item.id !== productId);
      }
      return prev.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.min(quantity, item.stock ?? 20) }
          : item,
      );
    });
  }, []);

  const removeFromCart = useCallback(
    (productId) => {
      setCart((prev) => prev.filter((item) => item.id !== productId));
      showToast("Item removed from bag");
    },
    [showToast],
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const login = useCallback(
    async (email, password) => {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Unable to sign in.");
      }
      setToken(data.token);
      setUser(data.user);
      showToast(`Welcome back, ${data.user.name.split(" ")[0]}`);
      return data.user;
    },
    [showToast],
  );

  const register = useCallback(
    async (name, email, password) => {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Unable to create account.");
      }
      setToken(data.token);
      setUser(data.user);
      showToast(`Welcome home, ${data.user.name.split(" ")[0]}`);
      return data.user;
    },
    [showToast],
  );

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    showToast("You’ve signed out");
  }, [showToast]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart],
  );

  const shippingFee =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
  const total = subtotal + shippingFee;

  const value = useMemo(
    () => ({
      user,
      token,
      cart,
      cartCount,
      subtotal,
      shippingFee,
      total,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      toast,
      showToast,
      dismissToast,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      login,
      register,
      logout,
    }),
    [
      user,
      token,
      cart,
      cartCount,
      subtotal,
      shippingFee,
      total,
      toast,
      showToast,
      dismissToast,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      login,
      register,
      logout,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}

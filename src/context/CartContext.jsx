/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { foods } from "../data/foods.js";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const noticeTimer = useRef(null);
  const [cartNotice, setCartNotice] = useState("");
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("bitebox-cart");
      const parsedCart = savedCart ? JSON.parse(savedCart) : [];
      if (!Array.isArray(parsedCart)) {
        console.warn("Ignoring malformed saved BiteBox cart");
        return [];
      }
      const restoredItems = new Map();
      let ignoredItemCount = 0;
      parsedCart.forEach((item) => {
        if (!item || typeof item !== "object" || !Number.isSafeInteger(item.quantity) || item.quantity < 1) {
          ignoredItemCount += 1;
          return;
        }
        const food = foods.find((candidate) => candidate.id === item.id);
        if (!food) {
          ignoredItemCount += 1;
          return;
        }
        const quantity = (restoredItems.get(food.id)?.quantity ?? 0) + item.quantity;
        if (!Number.isSafeInteger(quantity)) {
          ignoredItemCount += 1;
          return;
        }
        restoredItems.set(food.id, { ...food, quantity });
      });
      if (ignoredItemCount > 0) {
        console.warn("Some malformed items were removed from the saved BiteBox cart");
      }
      return [...restoredItems.values()];
    } catch (error) {
      console.error("Could not read the saved BiteBox cart", error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("bitebox-cart", JSON.stringify(cartItems));
    } catch (error) {
      console.error("Could not save the BiteBox cart", error);
    }
  }, [cartItems]);

  useEffect(
    () => () => {
      window.clearTimeout(noticeTimer.current);
    },
    [],
  );

  const showCartNotice = (message) => {
    setCartNotice(message);
    window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setCartNotice(""), 2400);
  };

  const addToCart = (food, quantity = 1) => {
    if (!food.isAvailable) return;
    setCartItems((current) => {
      const exists = current.find((item) => item.id === food.id);
      if (exists) {
        return current.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [...current, { ...food, quantity }];
    });
    showCartNotice(`${quantity} × ${food.name} added to cart`);
  };

  const increaseQuantity = (id) => {
    setCartItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const decreaseQuantity = (id) => {
    setCartItems((current) =>
      current
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (id) => {
    setCartItems((current) => current.filter((item) => item.id !== id));
    const item = cartItems.find((cartItem) => cartItem.id === id);
    if (item) showCartNotice(`${item.name} removed from cart`);
  };

  const clearCart = () => setCartItems([]);

  const distinctItemCount = cartItems.length;
  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartNotice,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        distinctItemCount,
        totalQuantity,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}

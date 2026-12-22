import { useEffect, useRef, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Favorites from "./pages/Favorites.jsx";
import FoodDetails from "./pages/FoodDetails.jsx";
import Cart from "./pages/Cart.jsx";
import FoodCheckout from "./pages/FoodCheckout.jsx";
import OrderSuccess from "./pages/OrderSuccess.jsx";
import Auth from "./pages/Auth.jsx";
import Profile from "./pages/Profile.jsx";
import RestaurantLayout from "./Layouts/RestaurantLayout.jsx";
import DinerLayout from "./Layouts/DinerLayout.jsx";
import RestaurantDashboard from "./Admin/RestaurantDashboard.jsx";
import CustomerManagement from "./Admin/CustomerManagement.jsx";
import MenuManagement from "./Admin/MenuManagement.jsx";
import DinerDashboard from "./User/DinerDashboard.jsx";
import MyFoodOrders from "./User/MyFoodOrders.jsx";
import Protect from "./utils/Protect.jsx";
import Unauthorized from "./pages/Unauthorized.jsx";
import { CheckIcon } from "./components/Icons.jsx";
import { favoriteToggled } from "./redux/userSlice.js";
import { loadFromStorage } from "./redux/store.js";

const CART_STORAGE_KEY = "bitebox-cart";

function App() {
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.currentUser);
  const foods = useSelector((state) => state.foods);
  const [cartItems, setCartItems] = useState(() =>
    loadFromStorage(CART_STORAGE_KEY, []),
  );
  const [cartNotice, setCartNotice] = useState("");
  const noticeTimer = useRef(null);
  const favoriteUserKey = currentUser?.email || "guest";
  const favorites = useSelector(
    (state) => state.user.favoritesByUser[favoriteUserKey] || [],
  );

  useEffect(
    () => () => {
      window.clearTimeout(noticeTimer.current);
    },
    [],
  );

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const showCartNotice = (message) => {
    setCartNotice(message);
    window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setCartNotice(""), 2400);
  };

  const toggleFavorite = (id) => {
    dispatch(favoriteToggled(id));
  };

  const addToCart = (food, quantity = 1) => {
    if (!food.isAvailable) {
      return false;
    }

    const existingItem = cartItems.find((item) => item.id === food.id);
    const nextCart = existingItem
      ? cartItems.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        )
      : [...cartItems, { ...food, quantity }];

    setCartItems(nextCart);
    showCartNotice(`${quantity} × ${food.name} added to cart`);
    return true;
  };

  const increaseQuantity = (id) => {
    const nextCart = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
    );
    setCartItems(nextCart);
  };

  const decreaseQuantity = (id) => {
    const nextCart = cartItems
      .map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
      )
      .filter((item) => item.quantity > 0);
    setCartItems(nextCart);
  };

  const removeFromCart = (id) => {
    const removedItem = cartItems.find((item) => item.id === id);
    const nextCart = cartItems.filter((item) => item.id !== id);
    setCartItems(nextCart);
    if (removedItem) {
      showCartNotice(`${removedItem.name} removed from cart`);
    }
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const distinctItemCount = cartItems.length;
  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );
  const subtotal = cartItems.reduce(
    (total, item) => {
      const currentFood = foods.find((food) => food.id === item.id);
      return (
        total +
        Number(currentFood?.price ?? item.price) *
          Number(item.quantity || 1)
      );
    },
    0,
  );

  return (
    <>
      <Navbar favoritesCount={favorites.length} totalQuantity={totalQuantity} />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              foods={foods}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onAddToCart={addToCart}
            />
          }
        />
        <Route
          path="/favorites"
          element={
            <Favorites
              foods={foods}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onAddToCart={addToCart}
            />
          }
        />
        <Route
          path="/food/:id"
          element={
            <FoodDetails
              foods={foods}
              key={pathname}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onAddToCart={addToCart}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              distinctItemCount={distinctItemCount}
              totalQuantity={totalQuantity}
              subtotal={subtotal}
              onIncreaseQuantity={increaseQuantity}
              onDecreaseQuantity={decreaseQuantity}
              onRemoveFromCart={removeFromCart}
            />
          }
        />
        <Route
          path="/checkout"
          element={
            <FoodCheckout
              cartItems={cartItems}
              subtotal={subtotal}
              onClearCart={clearCart}
            />
          }
        />
        <Route
          path="/order-success/:orderId"
          element={<OrderSuccess />}
        />
        <Route
          path="/login"
          element={
            <Auth
              key="login"
              isRegistering={false}
            />
          }
        />
        <Route
          path="/register"
          element={
            <Auth
              key="register"
              isRegistering
            />
          }
        />
        <Route
          path="/profile"
          element={
            currentUser ? (
              <Profile user={currentUser} favoriteCount={favorites.length} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route element={<Protect allowedRoles={["user", "seller", "admin"]} />}>
          <Route element={<DinerLayout favoritesCount={favorites.length} totalQuantity={totalQuantity} />}>
            <Route path="/account" element={<Navigate to="/account/dashboard" replace />} />
            <Route path="/account/dashboard" element={<DinerDashboard />} />
            <Route path="/account/orders" element={<MyFoodOrders />} />
          </Route>
        </Route>
        <Route element={<Protect allowedRoles={["admin", "seller"]} />}>
          <Route element={<RestaurantLayout favoritesCount={favorites.length} totalQuantity={totalQuantity} />}>
            <Route
              path="/dashboard"
              element={<RestaurantDashboard foods={foods} />}
            />
            <Route
              path="/menu/manage"
              element={<MenuManagement foods={foods} />}
            />
            <Route path="/menu/add" element={<MenuManagement foods={foods} />} />
            <Route
              path="/menu/edit/:id"
              element={<MenuManagement foods={foods} />}
            />
            <Route path="/admin" element={<Navigate to="/dashboard" replace />} />
            <Route element={<Protect allowedRoles={["admin"]} />}>
              <Route path="/admin/customers" element={<CustomerManagement />} />
            </Route>
          </Route>
        </Route>
        <Route
          path="*"
          element={
            <main className="page-shell empty-state">
              <h1>Page not found</h1>
              <Link className="primary-link" to="/">Back to menu</Link>
            </main>
          }
        />
      </Routes>
      {cartNotice && (
        <div className="cart-notice" role="status" aria-live="polite">
          <CheckIcon />
          <span>{cartNotice}</span>
        </div>
      )}
      <Footer />
    </>
  );
}

export default App;

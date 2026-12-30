import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import RestaurantLayout from "./Layouts/RestaurantLayout.jsx";
import DinerLayout from "./Layouts/DinerLayout.jsx";
import Protect from "./utils/Protect.jsx";
import Unauthorized from "./pages/Unauthorized.jsx";
import { CheckIcon } from "./components/Icons.jsx";
import { favoriteToggled } from "./redux/userSlice.js";
import { loadFromStorage } from "./redux/store.js";
import { restoreFoodImage } from "./data/foods.js";

const EMPTY_LIST = [];

// Load other pages only when the user opens them.
const Favorites = lazy(() => import("./pages/Favorites.jsx"));
const FoodDetails = lazy(() => import("./pages/FoodDetails.jsx"));
const Cart = lazy(() => import("./pages/Cart.jsx"));
const FoodCheckout = lazy(() => import("./pages/FoodCheckout.jsx"));
const OrderSuccess = lazy(() => import("./pages/OrderSuccess.jsx"));
const Auth = lazy(() => import("./pages/Auth.jsx"));
const Profile = lazy(() => import("./pages/Profile.jsx"));
const RestaurantDashboard = lazy(() => import("./Admin/RestaurantDashboard.jsx"));
const CustomerManagement = lazy(() => import("./Admin/CustomerManagement.jsx"));
const MenuManagement = lazy(() => import("./Admin/MenuManagement.jsx"));
const DinerDashboard = lazy(() => import("./User/DinerDashboard.jsx"));
const MyFoodOrders = lazy(() => import("./User/MyFoodOrders.jsx"));

const CART_STORAGE_KEY = "bitebox-cart";

function PublicLayout({ favoritesCount, totalQuantity }) {
  return (
    <div className="public-layout">
      <Navbar favoritesCount={favoritesCount} totalQuantity={totalQuantity} />
      <Outlet />
      <Footer />
    </div>
  );
}

function App() {
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.currentUser);
  const foods = useSelector((state) => state.foods);
  const [cartItems, setCartItems] = useState(() =>
    loadFromStorage(CART_STORAGE_KEY, []).map(restoreFoodImage),
  );
  const [cartNotice, setCartNotice] = useState("");
  const noticeTimer = useRef(null);
  const favoriteUserKey = currentUser?.email || "guest";
  const favorites = useSelector(
    (state) => state.user.favoritesByUser[favoriteUserKey] || EMPTY_LIST,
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

    setCartItems((items) => {
      const existingItem = items.find((item) => item.id === food.id);
      if (!existingItem) {
        return [...items, { ...food, quantity }];
      }

      // The dish is already in the cart, so increase that row's quantity.
      return items.map((item) => {
        if (item.id === food.id) {
          return { ...item, quantity: item.quantity + quantity };
        }
        return item;
      });
    });
    showCartNotice(`${quantity} × ${food.name} added to cart`);
    return true;
  };

  const increaseQuantity = (id) => {
    setCartItems((items) =>
      items.map((item) => {
        if (item.id === id) {
          return { ...item, quantity: item.quantity + 1 };
        }
        return item;
      }),
    );
  };

  const decreaseQuantity = (id) => {
    setCartItems((items) => {
      const updatedItems = items.map((item) => {
        if (item.id === id) {
          return { ...item, quantity: item.quantity - 1 };
        }
        return item;
      });
      // A dish with quantity zero is no longer in the cart.
      return updatedItems.filter((item) => item.quantity > 0);
    });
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
      const price = Number(currentFood?.price ?? item.price);
      const quantity = Number(item.quantity || 1);
      return total + price * quantity;
    },
    0,
  );

  return (
    <>
      <Suspense fallback={<div className="route-loading" role="status">Loading page...</div>}>
        <Routes>
          <Route element={<PublicLayout favoritesCount={favorites.length} totalQuantity={totalQuantity} />}>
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
            <Route element={<Protect allowedRoles={["user", "seller", "admin"]} />}>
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
              <Route path="/order-success/:orderId" element={<OrderSuccess />} />
            </Route>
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
            <Route
              path="*"
              element={
                <main className="page-shell empty-state">
                  <h1>Page not found</h1>
                  <Link className="primary-link" to="/">Back to menu</Link>
                </main>
              }
            />
          </Route>
          <Route element={<Protect allowedRoles={["user", "seller", "admin"]} />}>
            <Route element={<DinerLayout />}>
              <Route path="/account" element={<Navigate to="/account/dashboard" replace />} />
              <Route path="/account/dashboard" element={<DinerDashboard />} />
              <Route path="/account/orders" element={<MyFoodOrders />} />
            </Route>
          </Route>
          <Route element={<Protect allowedRoles={["admin", "seller"]} />}>
            <Route element={<RestaurantLayout />}>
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
                element={<MenuManagement key={pathname} foods={foods} />}
              />
              <Route path="/admin" element={<Navigate to="/dashboard" replace />} />
              <Route element={<Protect allowedRoles={["admin"]} />}>
                <Route path="/admin/customers" element={<CustomerManagement />} />
              </Route>
            </Route>
          </Route>
        </Routes>
      </Suspense>
      {cartNotice && (
        <div className="cart-notice" role="status" aria-live="polite">
          <CheckIcon />
          <span>{cartNotice}</span>
        </div>
      )}
    </>
  );
}

export default App;

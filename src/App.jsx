import { useEffect, useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Favorites from "./pages/Favorites.jsx";
import FoodDetails from "./pages/FoodDetails.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import { useCart } from "./context/CartContext.jsx";
import { CheckIcon } from "./components/Icons.jsx";
import { foods } from "./data/foods.js";

function App() {
  const { cartNotice } = useCart();
  const [favorites, setFavorites] = useState(() => {
    try {
      const savedFavorites = localStorage.getItem("bitebox-favorites");
      const parsedFavorites = savedFavorites ? JSON.parse(savedFavorites) : [];
      if (!Array.isArray(parsedFavorites)) {
        console.warn("Ignoring malformed saved BiteBox favorites");
        return [];
      }
      const validFavorites = [
        ...new Set(
          parsedFavorites.filter((id) => foods.some((food) => food.id === id)),
        ),
      ];
      if (validFavorites.length !== parsedFavorites.length) {
        console.warn("Some invalid or duplicate BiteBox favorites were ignored");
      }
      return validFavorites;
    } catch (error) {
      console.error("Could not read saved BiteBox favorites", error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("bitebox-favorites", JSON.stringify(favorites));
    } catch (error) {
      console.error("Could not save BiteBox favorites", error);
    }
  }, [favorites]);

  const toggleFavorite = (id) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id],
    );
  };

  return (
    <>
      <Navbar favoritesCount={favorites.length} />
      <Routes>
        <Route
          path="/"
          element={
            <Home favorites={favorites} onToggleFavorite={toggleFavorite} />
          }
        />
        <Route
          path="/favorites"
          element={
            <Favorites
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          }
        />
        <Route
          path="/food/:id"
          element={
            <FoodDetails
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          }
        />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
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

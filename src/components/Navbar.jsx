import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { MenuIcon, MoonIcon, SunIcon } from "./Icons.jsx";

function Navbar({ favoritesCount }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const { totalQuantity } = useCart();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const closeMenu = () => {
    setMenuOpen(false);
    if (window.matchMedia("(max-width: 760px)").matches) {
      menuButtonRef.current?.focus();
    }
  };

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <Link className="brand" to="/" onClick={closeMenu}>
          <span className="brand-mark">B</span>
          <span>BiteBox</span>
        </Link>
        <button
          className="menu-button"
          type="button"
          ref={menuButtonRef}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <MenuIcon isOpen={menuOpen} />
        </button>
        <div id="main-menu" className={menuOpen ? "nav-links open" : "nav-links"}>
          <NavLink to="/" end onClick={closeMenu}>Menu</NavLink>
          <NavLink to="/favorites" onClick={closeMenu}>
            Favorites <span className="nav-count">{favoritesCount}</span>
          </NavLink>
          {location.pathname === "/checkout" && (
            <span className="nav-current">Checkout</span>
          )}
        </div>
        <div className="navbar-actions">
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            title="Toggle theme"
            onClick={toggleTheme}
          >
            {theme === "light" ? (
              <MoonIcon />
            ) : (
              <SunIcon />
            )}
          </button>
          <NavLink className="cart-link" to="/cart" onClick={closeMenu}>
            <span>Cart</span>
            <span className="cart-count" aria-label={`${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`}>
              {totalQuantity}
            </span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;

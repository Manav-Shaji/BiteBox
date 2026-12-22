import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../redux/themeSlice.js";
import { userLogout } from "../redux/userSlice.js";
import { MenuIcon, MoonIcon, SunIcon } from "./Icons.jsx";

function Navbar({ favoritesCount, totalQuantity }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.mode);
  const currentUser = useSelector((state) => state.user.currentUser);
  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = () => {
    setMenuOpen(false);
    if (window.matchMedia("(max-width: 760px)").matches) {
      menuButtonRef.current?.focus();
    }
  };

  const handleLogout = () => {
    dispatch(userLogout());
    closeMenu();
    navigate("/");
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
          {currentUser ? (
            <>
              {["admin", "seller"].includes(currentUser.role) && (
                <NavLink to="/dashboard" onClick={closeMenu}>Manage menu</NavLink>
              )}
              <NavLink to="/account/dashboard" onClick={closeMenu}>My orders</NavLink>
              <NavLink to="/profile" onClick={closeMenu}>Account</NavLink>
              <button className="nav-logout" type="button" onClick={handleLogout}>
                Sign out
              </button>
            </>
          ) : (
            <NavLink to="/login" onClick={closeMenu}>Sign in</NavLink>
          )}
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
            onClick={() => dispatch(toggleTheme())}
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

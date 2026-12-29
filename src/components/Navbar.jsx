import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../redux/themeSlice.js";
import { userLogout } from "../redux/userSlice.js";
import { ChevronDown, CircleUserRound, LogIn, LogOut } from "lucide-react";
import { MenuIcon, MoonIcon, SunIcon } from "./Icons.jsx";

function Navbar({ favoritesCount, totalQuantity }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const profileMenuRef = useRef(null);
  const profileButtonRef = useRef(null);
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.mode);
  const currentUser = useSelector((state) => state.user.currentUser);
  const navigate = useNavigate();
  const dashboardPath = ["admin", "seller"].includes(currentUser?.role)
    ? "/dashboard"
    : "/account/dashboard";

  const closeMenu = () => {
    setMenuOpen(false);
    setProfileOpen(false);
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
    if (!menuOpen && !profileOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (profileOpen) {
          setProfileOpen(false);
          profileButtonRef.current?.focus();
        } else {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }
    };
    const handleOutsideClick = (event) => {
      if (!profileMenuRef.current?.contains(event.target)) setProfileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handleOutsideClick);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [menuOpen, profileOpen]);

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
          onClick={() => {
            setMenuOpen((open) => !open);
            setProfileOpen(false);
          }}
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
              <button className="nav-logout" type="button" onClick={handleLogout} title="Logout" aria-label="Logout">
                <LogOut size={22} aria-hidden="true" />
              </button>
              <div className="profile-dropdown" ref={profileMenuRef}>
                <button
                  className="nav-profile-button"
                  type="button"
                  title="Profile"
                  aria-label="Profile"
                  aria-expanded={profileOpen}
                  aria-controls="profile-menu"
                  ref={profileButtonRef}
                  onClick={() => setProfileOpen((open) => !open)}
                >
                  {currentUser.name?.trim() ? (
                    <span className="profile-initial">{currentUser.name.trim().charAt(0).toUpperCase()}</span>
                  ) : (
                    <CircleUserRound size={22} aria-hidden="true" />
                  )}
                  <ChevronDown size={16} aria-hidden="true" />
                </button>
                {profileOpen && (
                  <div id="profile-menu" className="profile-dropdown-menu">
                    <Link to="/profile" onClick={closeMenu}>My Profile</Link>
                    <Link to={dashboardPath} onClick={closeMenu}>Dashboard</Link>
                  </div>
                )}
              </div>
            </>
          ) : (
            <NavLink to="/login" onClick={closeMenu} title="Login" aria-label="Login"><LogIn size={22} aria-hidden="true" /></NavLink>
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

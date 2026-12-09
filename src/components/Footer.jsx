import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <Link className="brand" to="/">
          <span className="brand-mark">B</span>
          <span>BiteBox</span>
        </Link>
        <span>Choose well. Eat well.</span>
      </div>
      <nav className="footer-links" aria-label="Footer navigation">
        <Link to="/">Menu</Link>
        <Link to="/favorites">Favorites</Link>
        <Link to="/cart">Cart</Link>
      </nav>
      <span className="footer-copyright">© 2026 BiteBox</span>
    </footer>
  );
}

export default Footer;

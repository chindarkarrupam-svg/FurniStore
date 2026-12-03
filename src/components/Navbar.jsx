import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FiArrowUpRight,
  FiMenu,
  FiShoppingBag,
  FiX,
} from "react-icons/fi";

const links = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "Categories", to: "/categories" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="announcement">
        <span>Thoughtful design, delivered to your door.</span>
        <Link to="/shop">
          Explore the collection <FiArrowUpRight aria-hidden="true" />
        </Link>
      </div>
      <nav className="navbar page-shell" aria-label="Main navigation">
        <Link className="brand" to="/" onClick={closeMenu} aria-label="FurniStore home">
          <span className="brand-mark" aria-hidden="true">
            f.
          </span>
          <span>furni<span className="brand-light">store</span></span>
        </Link>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

        <div className={`nav-content${menuOpen ? " is-open" : ""}`}>
          <div className="nav-links">
            {links.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.to === "/"}
                onClick={closeMenu}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
          <div className="nav-actions">
            <Link className="nav-login" to="/login" onClick={closeMenu}>
              Log in
            </Link>
            <Link className="button button-dark nav-register" to="/register" onClick={closeMenu}>
              Create account
            </Link>
            <Link className="bag-link" to="/cart" aria-label="Shopping bag" onClick={closeMenu}>
              <FiShoppingBag aria-hidden="true" />
              <span className="bag-count">0</span>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

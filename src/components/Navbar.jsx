import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FiArrowUpRight,
  FiLogOut,
  FiMenu,
  FiShoppingBag,
  FiUser,
  FiX,
} from "react-icons/fi";
import { useStore } from "../context/StoreContext.jsx";

const links = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "Categories", to: "/categories" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout, cartCount } = useStore();

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="announcement">
        <span>Thoughtful design, delivered to your door — free shipping over $500.</span>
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
            {user ? (
              <>
                <Link className="nav-user-pill" to="/cart" onClick={closeMenu}>
                  <FiUser aria-hidden="true" />
                  <span>{user.name.split(" ")[0]}</span>
                </Link>
                <button
                  type="button"
                  className="nav-logout-btn"
                  onClick={() => {
                    logout();
                    closeMenu();
                  }}
                >
                  <FiLogOut aria-hidden="true" />
                  <span>Sign out</span>
                </button>
              </>
            ) : (
              <>
                <Link className="nav-login" to="/login" onClick={closeMenu}>
                  Log in
                </Link>
                <Link className="button button-dark nav-register" to="/register" onClick={closeMenu}>
                  Create account
                </Link>
              </>
            )}
            <Link className="bag-link" to="/cart" aria-label={`Shopping bag (${cartCount} items)`} onClick={closeMenu}>
              <FiShoppingBag aria-hidden="true" />
              <span className="bag-count">{cartCount}</span>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

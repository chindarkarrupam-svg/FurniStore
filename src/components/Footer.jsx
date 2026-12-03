import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiFacebook,
  FiInstagram,
  FiTwitter,
} from "react-icons/fi";

const footerLinks = [
  {
    heading: "Explore",
    links: [
      ["Shop all", "/shop"],
      ["Living room", "/shop?category=living-room"],
      ["Bedroom", "/shop?category=bedroom"],
      ["Dining", "/shop?category=dining"],
    ],
  },
  {
    heading: "About us",
    links: [
      ["Our story", "/about"],
      ["Craftsmanship", "/about"],
      ["Sustainability", "/about"],
      ["Get in touch", "/contact"],
    ],
  },
  {
    heading: "Helpful links",
    links: [
      ["Shipping & delivery", "/contact"],
      ["Returns", "/contact"],
      ["Shopping bag", "/cart"],
      ["FAQs", "/contact"],
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [statusMessage, setStatusMessage] = useState("No clutter. Just the good stuff.");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubscribe(event) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (!response.ok) {
        setStatusMessage(data.error || "Please enter a valid email address.");
      } else {
        setStatusMessage(data.message);
        setEmail("");
      }
    } catch {
      setStatusMessage("Unable to subscribe right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <footer className="site-footer">
      <div className="page-shell">
        <div className="footer-main">
          <div className="footer-intro">
            <Link className="brand footer-brand" to="/">
              <span className="brand-mark" aria-hidden="true">f.</span>
              <span>furni<span className="brand-light">store</span></span>
            </Link>
            <p>Furniture for slow mornings, long dinners, and everything in between.</p>
            <div className="social-links" aria-label="Social media">
              <Link to="/contact" aria-label="Instagram"><FiInstagram /></Link>
              <Link to="/contact" aria-label="Twitter"><FiTwitter /></Link>
              <Link to="/contact" aria-label="Facebook"><FiFacebook /></Link>
            </div>
          </div>

          {footerLinks.map((group) => (
            <div className="footer-link-group" key={group.heading}>
              <h3>{group.heading}</h3>
              {group.links.map(([label, href]) => (
                <Link to={href} key={label}>{label}</Link>
              ))}
            </div>
          ))}

          <div className="newsletter">
            <h3>A little good living, in your inbox.</h3>
            <p>New arrivals, thoughtful spaces, and a welcome treat on your first order.</p>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <label className="visually-hidden" htmlFor="newsletter-email">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Your email address"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" aria-label="Join the newsletter" disabled={submitting}>
                <FiArrowRight />
              </button>
            </form>
            <span className="newsletter-note" role="status">
              {statusMessage}
            </span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} FurniStore. Made for living.</span>
          <div>
            <Link to="/contact">Privacy</Link>
            <Link to="/contact">Terms</Link>
          </div>
          <span>Designed with intention</span>
        </div>
      </div>
    </footer>
  );
}

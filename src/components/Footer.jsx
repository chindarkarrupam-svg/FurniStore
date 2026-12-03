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
      ["Living room", "/categories"],
      ["Bedroom", "/categories"],
      ["Dining", "/categories"],
    ],
  },
  {
    heading: "About us",
    links: [
      ["Our story", "/about"],
      ["Journal", "/about"],
      ["Sustainability", "/about"],
      ["Get in touch", "/contact"],
    ],
  },
  {
    heading: "Helpful links",
    links: [
      ["Shipping & delivery", "/contact"],
      ["Returns", "/contact"],
      ["Care guide", "/contact"],
      ["FAQs", "/contact"],
    ],
  },
];

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(event) {
    event.preventDefault();
    setSubscribed(true);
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
                required
              />
              <button type="submit" aria-label="Join the newsletter">
                <FiArrowRight />
              </button>
            </form>
            <span className="newsletter-note" role="status">
              {subscribed
                ? "Thanks! This demo doesn't send or store email addresses."
                : "No clutter. Just the good stuff."}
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

import { useState } from "react";
import { FiArrowRight, FiCheckCircle, FiChevronDown, FiMail, FiMapPin } from "react-icons/fi";
import { useStore } from "../context/StoreContext.jsx";

const faqs = [
  {
    q: "How long does delivery take?",
    a: "In-stock pieces ship within 3–5 business days. Made-to-order upholstery pieces are crafted in 3–4 weeks and delivered with room-of-choice placement.",
  },
  {
    q: "Do orders really ship free over $500?",
    a: "Yes — every order with a subtotal of $500 or more automatically qualifies for complimentary standard delivery.",
  },
  {
    q: "What is your return policy?",
    a: "You have 30 days from delivery to live with your piece. If it doesn’t feel quite right in your space, reach out and we’ll arrange a return pickup.",
  },
  {
    q: "How should I care for solid oak and linen?",
    a: "Dust oak surfaces with a dry microfiber cloth and avoid harsh cleaners. Spot-clean Belgian linen cushions gently with mild soap and cool water.",
  },
];

export default function Contact() {
  const { user, showToast } = useStore();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [topic, setTopic] = useState("Product & sizing advice");
  const [orderReference, setOrderReference] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedNote, setSubmittedNote] = useState("");
  const [openFaq, setOpenFaq] = useState(0);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmittedNote("");
    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          topic,
          orderReference,
          message,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Unable to send your message.");
      }
      setSubmittedNote(data.message);
      setOrderReference("");
      setMessage("");
      showToast("Message sent to our care team");
    } catch (err) {
      setError(err.message || "Unable to send your message.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="contact-page page-shell">
      <div className="contact-grid">
        <div className="contact-intro">
          <span className="eyebrow">
            <span className="eyebrow-line" /> We’re here to help
          </span>
          <h1>
            Let’s make it <em>feel like home.</em>
          </h1>
          <p>
            Questions about dimensions, fabric swatches, delivery windows, or an
            existing order? Send us a note and a real person from our studio will
            reply within one business day.
          </p>

          <div className="contact-options">
            <div>
              <FiMail aria-hidden="true" />
              <span>
                <strong>Customer care</strong>
                <small>care@furnistore.studio · Mon–Fri, 9am–6pm</small>
              </span>
            </div>
            <div>
              <FiMapPin aria-hidden="true" />
              <span>
                <strong>Showroom</strong>
                <small>418 Alder Street, Portland · Open daily 10am–6pm</small>
              </span>
            </div>
          </div>

          <div className="faq-section">
            <h2>Common questions</h2>
            {faqs.map((faq, index) => (
              <div className="faq-item" key={faq.q}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={openFaq === index}
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                >
                  <span>{faq.q}</span>
                  <FiChevronDown
                    className={openFaq === index ? "is-rotated" : ""}
                    aria-hidden="true"
                  />
                </button>
                {openFaq === index && <p className="faq-answer">{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>

        <form className="auth-card contact-form-card" onSubmit={handleSubmit}>
          <h2>Send a message</h2>

          {error && (
            <div className="inline-alert" role="alert">
              {error}
            </div>
          )}

          {submittedNote && (
            <div className="inline-success" role="status">
              <FiCheckCircle aria-hidden="true" />
              <span>{submittedNote}</span>
            </div>
          )}

          <div className="form-field">
            <label htmlFor="contact-name">Your name</label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Maya Patel"
            />
          </div>

          <div className="form-field">
            <label htmlFor="contact-email">Email address</label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <div className="form-row-2">
            <div className="form-field">
              <label htmlFor="contact-topic">Topic</label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              >
                <option value="Product & sizing advice">Product & sizing advice</option>
                <option value="Delivery & shipping">Delivery & shipping</option>
                <option value="Order assistance">Order assistance</option>
                <option value="Returns & care">Returns & care</option>
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="contact-ref">Order # (optional)</label>
              <input
                id="contact-ref"
                type="text"
                value={orderReference}
                onChange={(e) => setOrderReference(e.target.value)}
                placeholder="FS-1A2B3C4D"
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="contact-message">How can we help?</label>
            <textarea
              id="contact-message"
              rows={5}
              required
              minLength={10}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your room, dimensions, or order question…"
            />
          </div>

          <button
            type="submit"
            className="button button-dark auth-submit"
            disabled={submitting}
          >
            {submitting ? "Sending message…" : "Send message"}
            <FiArrowRight aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCheckCircle,
  FiPackage,
  FiTrash2,
  FiTruck,
} from "react-icons/fi";
import { useStore } from "../context/StoreContext.jsx";

function formatMoney(value) {
  return `$${Number(value).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function Cart() {
  const {
    user,
    token,
    cart,
    subtotal,
    shippingFee,
    total,
    freeShippingThreshold,
    updateQuantity,
    removeFromCart,
    clearCart,
    showToast,
  } = useStore();

  const [customerName, setCustomerName] = useState(user?.name || "");
  const [customerEmail, setCustomerEmail] = useState(user?.email || "");
  const [shippingAddress, setShippingAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [placedOrder, setPlacedOrder] = useState(null);
  const [orderHistory, setOrderHistory] = useState([]);

  useEffect(() => {
    if (user) {
      setCustomerName((prev) => prev || user.name);
      setCustomerEmail((prev) => prev || user.email);
    }
  }, [user]);

  useEffect(() => {
    if (!token) {
      setOrderHistory([]);
      return;
    }
    let ignore = false;
    fetch("/api/orders", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (!ignore && Array.isArray(data)) setOrderHistory(data);
      })
      .catch(() => {});
    return () => {
      ignore = true;
    };
  }, [token, placedOrder]);

  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const shippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  async function handleCheckout(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const headers = { "Content-Type": "application/json" };
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
      const response = await fetch("/api/orders", {
        method: "POST",
        headers,
        body: JSON.stringify({
          customerName,
          customerEmail,
          shippingAddress,
          city,
          postalCode,
          items: cart.map((item) => ({
            productId: item.id,
            quantity: item.quantity,
          })),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Unable to place your order.");
      }
      setPlacedOrder(data);
      clearCart();
      setShippingAddress("");
      setCity("");
      setPostalCode("");
      showToast(`Order ${data.orderNumber} confirmed`);
    } catch (err) {
      setError(err.message || "Unable to place your order.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="cart-page page-shell">
      <div className="shop-header">
        <div>
          <span className="eyebrow">
            <span className="eyebrow-line" /> Your shopping bag
          </span>
          <h1>
            Room for something <em>lovely.</em>
          </h1>
        </div>
        <Link className="text-link" to="/shop">
          Continue shopping <FiArrowRight aria-hidden="true" />
        </Link>
      </div>

      {placedOrder ? (
        <div className="order-confirmation-card">
          <div className="order-confirmation-head">
            <FiCheckCircle aria-hidden="true" />
            <div>
              <span className="eyebrow">Order confirmed</span>
              <h2>Thank you, {placedOrder.customerName.split(" ")[0]}.</h2>
              <p>
                Order <strong>{placedOrder.orderNumber}</strong> is confirmed and
                will ship to {placedOrder.shippingAddress}, {placedOrder.city}.
              </p>
            </div>
          </div>

          <div className="order-confirmation-items">
            {placedOrder.items.map((item) => (
              <div className="order-summary-row" key={item.id}>
                <span>
                  {item.productName} × {item.quantity}
                </span>
                <strong>{formatMoney(item.unitPrice * item.quantity)}</strong>
              </div>
            ))}
            <div className="order-summary-row muted">
              <span>Shipping</span>
              <span>
                {Number(placedOrder.shippingFee) === 0
                  ? "Free"
                  : formatMoney(placedOrder.shippingFee)}
              </span>
            </div>
            <div className="order-summary-row total">
              <span>Total paid</span>
              <strong>{formatMoney(placedOrder.total)}</strong>
            </div>
          </div>

          <div className="order-confirmation-actions">
            <button
              type="button"
              className="button button-dark"
              onClick={() => setPlacedOrder(null)}
            >
              Done
            </button>
            <Link className="button button-outline" to="/shop">
              Browse more furniture
            </Link>
          </div>
        </div>
      ) : cart.length === 0 ? (
        <div className="empty-state-box">
          <h3>Your shopping bag is empty.</h3>
          <p>
            Explore our collection of sofas, dining tables, lighting, and bedroom
            essentials.
          </p>
          <Link className="button button-dark" to="/shop">
            Browse the collection <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items-col">
            <div className="shipping-meter">
              <div className="shipping-meter-text">
                <FiTruck aria-hidden="true" />
                {remainingForFreeShipping === 0 ? (
                  <span>You’ve unlocked complimentary delivery!</span>
                ) : (
                  <span>
                    Add <strong>{formatMoney(remainingForFreeShipping)}</strong>{" "}
                    more for free delivery
                  </span>
                )}
              </div>
              <div className="shipping-meter-track">
                <div
                  className="shipping-meter-fill"
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>

            <div className="cart-list">
              {cart.map((item) => (
                <article className="cart-item-row" key={item.id}>
                  <div className={`cart-item-thumb ${item.tone || "sand"}`}>
                    <img src={item.imageUrl} alt={item.name} />
                  </div>
                  <div className="cart-item-details">
                    <span className="product-category">{item.categoryName}</span>
                    <h3>{item.name}</h3>
                    <span className="cart-unit-price">
                      {formatMoney(item.price)} each
                    </span>
                  </div>
                  <div className="qty-stepper" aria-label={`Quantity for ${item.name}`}>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <div className="cart-item-subtotal">
                    <strong>{formatMoney(item.price * item.quantity)}</strong>
                    <button
                      type="button"
                      className="cart-remove-btn"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.name}`}
                    >
                      <FiTrash2 aria-hidden="true" /> Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="checkout-panel">
            <h2>Order summary</h2>
            <div className="order-summary-row">
              <span>Subtotal</span>
              <span>{formatMoney(subtotal)}</span>
            </div>
            <div className="order-summary-row">
              <span>Delivery</span>
              <span>{shippingFee === 0 ? "Free" : formatMoney(shippingFee)}</span>
            </div>
            <div className="order-summary-row total">
              <span>Total</span>
              <strong>{formatMoney(total)}</strong>
            </div>

            <form className="checkout-form" onSubmit={handleCheckout}>
              <h3>Delivery details</h3>

              {error && (
                <div className="inline-alert" role="alert">
                  {error}
                </div>
              )}

              <div className="form-field">
                <label htmlFor="checkout-name">Full name</label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Maya Patel"
                />
              </div>

              <div className="form-field">
                <label htmlFor="checkout-email">Email address</label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="maya@example.com"
                />
              </div>

              <div className="form-field">
                <label htmlFor="checkout-address">Street address</label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="214 Maple Street, Apt 4B"
                />
              </div>

              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="checkout-city">City</label>
                  <input
                    id="checkout-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Portland"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="checkout-zip">Postal code</label>
                  <input
                    id="checkout-zip"
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="97205"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="button button-dark checkout-submit"
                disabled={submitting}
              >
                {submitting ? "Placing order…" : `Place order — ${formatMoney(total)}`}
              </button>

              {!user && (
                <p className="checkout-hint">
                  Checking out as guest. <Link to="/login">Sign in</Link> to save
                  orders to your account.
                </p>
              )}
            </form>
          </aside>
        </div>
      )}

      {user && orderHistory.length > 0 && (
        <div className="order-history-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-line" /> Account orders
              </span>
              <h2>Your past orders</h2>
            </div>
          </div>
          <div className="order-history-grid">
            {orderHistory.map((order) => (
              <article className="order-history-card" key={order.id}>
                <div className="order-history-top">
                  <div>
                    <FiPackage aria-hidden="true" />
                    <strong>{order.orderNumber}</strong>
                  </div>
                  <span className="status-pill">{order.status}</span>
                </div>
                <p className="order-history-address">
                  {order.shippingAddress}, {order.city} {order.postalCode}
                </p>
                <div className="order-history-items">
                  {order.items.map((item) => (
                    <span key={item.id}>
                      {item.productName} × {item.quantity}
                    </span>
                  ))}
                </div>
                <div className="order-history-total">
                  <span>Total</span>
                  <strong>{formatMoney(order.total)}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

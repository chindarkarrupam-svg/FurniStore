import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowRight, FiEye, FiEyeOff } from "react-icons/fi";
import { useStore } from "../context/StoreContext.jsx";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { login } = useStore();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(email, password);
      navigate("/shop");
    } catch (err) {
      setError(err.message || "Invalid email or password.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="route-page page-shell">
      <div className="route-page-copy">
        <span className="eyebrow">
          <span className="eyebrow-line" /> Welcome back
        </span>
        <h1>
          Good to have you <em>home.</em>
        </h1>
        <p>
          Sign in to view your saved orders, track deliveries, and check out
          faster.
        </p>
        <Link className="text-link" to="/register">
          New to FurniStore? Create an account <FiArrowRight aria-hidden="true" />
        </Link>
      </div>

      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>Sign in</h2>

        {error && (
          <div className="inline-alert" role="alert">
            {error}
          </div>
        )}

        <div className="form-field">
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>

        <div className="form-field">
          <label htmlFor="login-password">Password</label>
          <div className="password-input-wrap">
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="button button-dark auth-submit"
          disabled={submitting}
        >
          {submitting ? "Signing in…" : "Sign in"}
          <FiArrowRight aria-hidden="true" />
        </button>

        <p className="auth-switch">
          Don’t have an account yet? <Link to="/register">Create one</Link>
        </p>
      </form>
    </section>
  );
}

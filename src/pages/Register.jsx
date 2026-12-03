import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowRight, FiEye, FiEyeOff } from "react-icons/fi";
import { useStore } from "../context/StoreContext.jsx";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { register } = useStore();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (password.length < 6) {
      setError("Please choose a password with at least 6 characters.");
      return;
    }
    setSubmitting(true);
    try {
      await register(name, email, password);
      navigate("/shop");
    } catch (err) {
      setError(err.message || "Unable to create account.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="route-page page-shell">
      <div className="route-page-copy">
        <span className="eyebrow">
          <span className="eyebrow-line" /> Make yourself at home
        </span>
        <h1>
          A little more <em>personal.</em>
        </h1>
        <p>
          Create a FurniStore account to keep your order history in one place
          and enjoy seamless checkout.
        </p>
        <Link className="text-link" to="/login">
          Already have an account? Sign in <FiArrowRight aria-hidden="true" />
        </Link>
      </div>

      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>Create account</h2>

        {error && (
          <div className="inline-alert" role="alert">
            {error}
          </div>
        )}

        <div className="form-field">
          <label htmlFor="reg-name">Full name</label>
          <input
            id="reg-name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Maya Patel"
          />
        </div>

        <div className="form-field">
          <label htmlFor="reg-email">Email address</label>
          <input
            id="reg-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>

        <div className="form-field">
          <label htmlFor="reg-password">Password (minimum 6 characters)</label>
          <div className="password-input-wrap">
            <input
              id="reg-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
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
          {submitting ? "Creating account…" : "Create account"}
          <FiArrowRight aria-hidden="true" />
        </button>

        <p className="auth-switch">
          Already registered? <Link to="/login">Sign in</Link>
        </p>
      </form>
    </section>
  );
}

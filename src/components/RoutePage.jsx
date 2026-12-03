import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

export default function RoutePage({
  eyebrow,
  title,
  description,
  actionLabel = "Return home",
  actionTo = "/",
  children,
}) {
  return (
    <section className="route-page page-shell">
      <div className="route-page-copy">
        <span className="eyebrow"><span className="eyebrow-line" /> {eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        <Link className="button button-dark" to={actionTo}>
          {actionLabel} <FiArrowRight aria-hidden="true" />
        </Link>
      </div>
      {children}
    </section>
  );
}

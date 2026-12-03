import { Link } from "react-router-dom";
import RoutePage from "../components/RoutePage.jsx";

export default function Register() {
  return (
    <RoutePage
      eyebrow="Make yourself at home"
      title={<>A little more personal, <em>soon.</em></>}
      description="Customer registration and account features are planned for the authentication phase."
      actionLabel="Back to sign in"
      actionTo="/login"
    >
      <div className="route-note">
        <span className="route-note-number">f.</span>
        <div>
          <strong>Registration is not active yet.</strong>
          <p>No personal details are collected on this preview page.</p>
          <Link className="text-link" to="/">Continue browsing</Link>
        </div>
      </div>
    </RoutePage>
  );
}

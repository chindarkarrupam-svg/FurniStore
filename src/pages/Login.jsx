import { Link } from "react-router-dom";
import RoutePage from "../components/RoutePage.jsx";

export default function Login() {
  return (
    <RoutePage
      eyebrow="Welcome back"
      title={<>Good to have you <em>home.</em></>}
      description="Customer sign-in and session handling are planned for the authentication phase."
      actionLabel="Create an account"
      actionTo="/register"
    >
      <div className="route-note">
        <span className="route-note-number">f.</span>
        <div>
          <strong>Accounts are not active yet.</strong>
          <p>This Phase 1 preview does not collect or store passwords.</p>
          <Link className="text-link" to="/">Continue browsing</Link>
        </div>
      </div>
    </RoutePage>
  );
}

import { FiMail, FiMessageCircle } from "react-icons/fi";
import RoutePage from "../components/RoutePage.jsx";

export default function Contact() {
  return (
    <RoutePage
      eyebrow="We’re here to help"
      title={<>Let’s make it <em>feel like home.</em></>}
      description="Questions about FurniStore? Our customer-support form and order assistance will be added in a later phase."
      actionLabel="Return home"
      actionTo="/"
    >
      <div className="contact-options">
        <div><FiMail /><span><strong>Customer care</strong><small>Contact options coming soon</small></span></div>
        <div><FiMessageCircle /><span><strong>Helpful answers</strong><small>FAQs will be available here</small></span></div>
      </div>
    </RoutePage>
  );
}

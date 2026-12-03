import { Link } from "react-router-dom";
import RoutePage from "../components/RoutePage.jsx";

export default function Cart() {
  return (
    <RoutePage
      eyebrow="Your shopping bag"
      title={<>Room for something <em>lovely.</em></>}
      description="Your cart and saved items will be available when shopping functionality is added."
      actionLabel="Browse the collection"
      actionTo="/shop"
    >
      <div className="route-note">
        <span className="route-note-number">0</span>
        <div>
          <strong>Your bag is empty for now.</strong>
          <p>Product selection and cart persistence are part of a later phase.</p>
          <Link className="text-link" to="/shop">Visit the shop</Link>
        </div>
      </div>
    </RoutePage>
  );
}

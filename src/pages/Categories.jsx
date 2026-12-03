import { Link } from "react-router-dom";
import RoutePage from "../components/RoutePage.jsx";

const categoryPreviews = [
  {
    name: "Living room",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Dining",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Bedroom",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=85",
  },
];

export default function Categories() {
  return (
    <RoutePage
      eyebrow="Browse by room"
      title={<>A place for <em>everyday.</em></>}
      description="Explore furniture for the rooms where life happens. Product browsing and category filters will follow in the next phase."
      actionLabel="View the collection"
      actionTo="/shop"
    >
      <div className="route-category-grid">
        {categoryPreviews.map((category) => (
          <Link className="route-category-card" to="/shop" key={category.name}>
            <img src={category.image} alt={`${category.name} furniture`} />
            <span>{category.name}</span>
          </Link>
        ))}
      </div>
    </RoutePage>
  );
}

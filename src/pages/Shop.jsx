import RoutePage from "../components/RoutePage.jsx";

export default function Shop() {
  return (
    <RoutePage
      eyebrow="The collection"
      title={<>Furniture for <em>real living.</em></>}
      description="Our full product catalogue, search, filters, and product details are coming in the next development phase."
      actionLabel="Explore categories"
      actionTo="/categories"
    >
      <div className="route-note">
        <span className="route-note-number">01</span>
        <div>
          <strong>A thoughtful collection is on its way.</strong>
          <p>For now, take a look around the home page and get to know our design point of view.</p>
        </div>
      </div>
    </RoutePage>
  );
}

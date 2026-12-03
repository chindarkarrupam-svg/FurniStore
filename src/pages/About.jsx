import RoutePage from "../components/RoutePage.jsx";

export default function About() {
  return (
    <RoutePage
      eyebrow="Our point of view"
      title={<>Good design should feel <em>like home.</em></>}
      description="We believe the best rooms aren’t finished in a day. They’re built slowly, with pieces chosen for how they feel, how they’re made, and how long they’ll stay."
      actionLabel="Meet the collection"
      actionTo="/shop"
    >
      <div className="route-image">
        <img
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85"
          alt="Natural wood details in a thoughtfully furnished home"
        />
        <span>Less, but better.</span>
      </div>
    </RoutePage>
  );
}

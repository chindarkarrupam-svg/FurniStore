import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import RoutePage from "../components/RoutePage.jsx";

export default function About() {
  return (
    <>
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

      <section className="about-pillars page-shell">
        <div className="about-pillar-card">
          <span>01</span>
          <h3>FSC-certified timber</h3>
          <p>Every oak, walnut, and ash frame comes from responsibly managed forests and is finished with low-VOC plant oils.</p>
        </div>
        <div className="about-pillar-card">
          <span>02</span>
          <h3>Honest joinery</h3>
          <p>Mortise-and-tenon joints and solid hardwood blocks ensure each sofa, table, and bed ages gracefully over decades.</p>
        </div>
        <div className="about-pillar-card">
          <span>03</span>
          <h3>Made for slow living</h3>
          <p>Calm silhouettes and tactile Belgian linen upholstery designed to bring quiet warmth to everyday routines.</p>
        </div>
      </section>

      <section className="closing-note">
        <span>Have a space in mind?</span>
        <Link to="/contact" aria-label="Contact our team"><FiArrowRight /></Link>
      </section>
    </>
  );
}

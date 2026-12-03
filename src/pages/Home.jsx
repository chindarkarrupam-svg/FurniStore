import {
  FiArrowDownRight,
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiStar,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const categories = [
  {
    name: "Living room",
    slug: "living-room",
    count: "24 pieces",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
    className: "category-large",
  },
  {
    name: "Dining",
    slug: "dining",
    count: "18 pieces",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Bedroom",
    slug: "bedroom",
    count: "16 pieces",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85",
  },
];

const products = [
  {
    slug: "the-sunday-sofa",
    name: "The Sunday Sofa",
    category: "Living room",
    price: "$1,890",
    label: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=85",
    tone: "sand",
  },
  {
    slug: "forma-lounge-chair",
    name: "Forma Lounge Chair",
    category: "Lounge chairs",
    price: "$740",
    label: "Made to order",
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=85",
    tone: "clay",
  },
  {
    slug: "arlo-side-table",
    name: "Arlo Side Table",
    category: "Side tables",
    price: "$320",
    label: "New arrival",
    image:
      "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=1000&q=85",
    tone: "cream",
  },
];

const reviews = [
  {
    quote: "Our living room finally feels like us. The quality is even better than we imagined.",
    name: "Maya R.",
    detail: "Verified customer",
  },
  {
    quote: "Beautifully made, easy to put together, and delivered with so much care.",
    name: "Daniel K.",
    detail: "Verified customer",
  },
  {
    quote: "The kind of piece you know you’ll keep for years. Worth every penny.",
    name: "Aisha T.",
    detail: "Verified customer",
  },
];

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link
        className={`product-image ${product.tone}`}
        to={`/shop?product=${product.slug}`}
        aria-label={`View ${product.name}`}
      >
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="product-label">{product.label}</span>
        <span className="product-quick-view">Discover <FiArrowUpRight /></span>
      </Link>
      <div className="product-meta">
        <div>
          <span className="product-category">{product.category}</span>
          <h3>{product.name}</h3>
        </div>
        <span className="product-price">{product.price}</span>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero page-shell" id="home">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-line" /> A softer kind of home</span>
          <h1>Make room<br />for <em>living.</em></h1>
          <p>Thoughtful furniture, made for the everyday moments that matter most.</p>
          <div className="hero-actions">
            <Link className="button button-dark" to="/shop">
              Shop the collection <FiArrowRight aria-hidden="true" />
            </Link>
            <Link className="text-link" to="/about">Our approach <FiArrowUpRight aria-hidden="true" /></Link>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack" aria-hidden="true">
              <span>M</span><span>A</span><span>J</span>
            </div>
            <div>
              <div className="proof-stars" aria-label="Rated 4.9 out of 5">
                {[1, 2, 3, 4, 5].map((star) => <FiStar key={star} fill="currentColor" />)}
              </div>
              <span>Loved in 2,000+ homes</span>
            </div>
          </div>
          <span className="hero-index">01 <span /> 03</span>
        </div>
        <div className="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90"
            alt="A calm, sunlit living room with a neutral sofa and natural wood furniture"
          />
          <div className="hero-image-note">
            <span className="note-dot" />
            <span>Spaces to settle into</span>
            <FiArrowDownRight aria-hidden="true" />
          </div>
          <div className="hero-caption">The Sunday Collection <span>— 2025</span></div>
        </div>
        <div className="hero-side-note">DESIGNED FOR THE WAY YOU LIVE</div>
      </section>

      <section className="benefit-strip" aria-label="FurniStore benefits">
        <div className="page-shell benefit-inner">
          <div><FiCheck /><span>Thoughtfully sourced materials</span></div>
          <div><FiCheck /><span>Made to last, not to landfill</span></div>
          <div><FiCheck /><span>Free delivery on orders over $500</span></div>
        </div>
      </section>

      <section className="section page-shell categories-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><span className="eyebrow-line" /> Find your feeling</span>
            <h2>Rooms to <em>come home to.</em></h2>
          </div>
          <Link className="text-link" to="/categories">Explore all categories <FiArrowUpRight /></Link>
        </div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <Link
              className={`category-card ${category.className || ""}`}
              to={`/shop?category=${category.slug}`}
              key={category.name}
            >
              <img src={category.image} alt={`${category.name} furniture inspiration`} loading="lazy" />
              <div className="category-overlay" />
              <div className="category-info">
                <div>
                  <span>{category.count}</span>
                  <h3>{category.name}</h3>
                </div>
                <span className="circle-arrow" aria-hidden="true"><FiArrowUpRight /></span>
              </div>
              {index === 0 && <span className="category-number">01 / 03</span>}
            </Link>
          ))}
        </div>
      </section>

      <section className="featured-section">
        <div className="page-shell section">
          <div className="section-heading">
            <div>
              <span className="eyebrow"><span className="eyebrow-line" /> The pieces you’ll keep</span>
              <h2>Considered <em>comfort.</em></h2>
            </div>
            <Link className="text-link" to="/shop">Shop all furniture <FiArrowUpRight /></Link>
          </div>
          <div className="product-grid">
            {products.map((product) => <ProductCard key={product.name} product={product} />)}
          </div>
          <div className="collection-cta">
            <span>Objects with a little more soul.</span>
            <Link className="button button-outline" to="/shop">Discover our collection <FiArrowRight /></Link>
          </div>
        </div>
      </section>

      <section className="story-section">
        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85"
            alt="Warm wood and handcrafted details in a thoughtfully furnished home"
            loading="lazy"
          />
          <span className="image-stamp">Made with<br />meaning</span>
        </div>
        <div className="story-copy">
          <span className="eyebrow"><span className="eyebrow-line" /> A little less, a lot better</span>
          <h2>Good design<br />should feel <em>like home.</em></h2>
          <p>We believe the best rooms aren’t finished in a day. They’re built slowly, with pieces chosen for how they feel, how they’re made, and how long they’ll stay.</p>
          <Link className="text-link" to="/about">A note from our founders <FiArrowUpRight /></Link>
          <div className="story-stat">
            <strong>12<span>+</span></strong>
            <span>years of making<br />everyday feel special</span>
          </div>
        </div>
      </section>

      <section className="offer-banner">
        <div className="offer-inner page-shell">
          <div>
            <span className="eyebrow">A little welcome home</span>
            <h2>Good things start<br />with <em>10% off.</em></h2>
            <p>Sign up for notes on thoughtful living and take 10% off your first order.</p>
            <Link className="button button-light" to="/register">Get the welcome note <FiArrowRight /></Link>
          </div>
          <div className="offer-image">
            <img
              src="https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1100&q=85"
              alt="A cozy reading corner with a comfortable armchair"
              loading="lazy"
            />
            <span>Slow down. Settle in.</span>
          </div>
        </div>
      </section>

      <section className="section reviews-section page-shell">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><span className="eyebrow-line" /> Notes from home</span>
            <h2>Kind words, <em>well lived.</em></h2>
          </div>
          <div className="review-score">
            <div className="proof-stars">{[1, 2, 3, 4, 5].map((star) => <FiStar key={star} fill="currentColor" />)}</div>
            <span>4.9 out of 5 from 850+ reviews</span>
          </div>
        </div>
        <div className="review-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <div className="proof-stars" aria-label="5 out of 5 stars">
                {[1, 2, 3, 4, 5].map((star) => <FiStar key={star} fill="currentColor" />)}
              </div>
              <blockquote>“{review.quote}”</blockquote>
              <div className="review-author"><span className="review-avatar">{review.name.charAt(0)}</span><div><strong>{review.name}</strong><span>{review.detail}</span></div></div>
            </article>
          ))}
        </div>
      </section>

      <section className="closing-note">
        <span>Make yourself at home.</span>
        <Link to="/" aria-label="Back to home"><FiArrowUpRight /></Link>
      </section>
    </>
  );
}

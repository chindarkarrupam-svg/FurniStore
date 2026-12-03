import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => {
        if (!ignore && Array.isArray(data)) {
          setCategories(data);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <section className="categories-page page-shell">
      <div className="shop-header">
        <div>
          <span className="eyebrow">
            <span className="eyebrow-line" /> Browse by room
          </span>
          <h1>
            A place for <em>everyday.</em>
          </h1>
          <p>
            Select any room below to explore curated pieces tailored for calm,
            comfortable living.
          </p>
        </div>
        <Link className="button button-dark" to="/shop">
          View all furniture <FiArrowRight aria-hidden="true" />
        </Link>
      </div>

      {loading ? (
        <div className="categories-catalog-grid">
          {[1, 2, 3, 4, 5].map((n) => (
            <div className="product-skeleton" key={n} aria-hidden="true" />
          ))}
        </div>
      ) : (
        <div className="categories-catalog-grid">
          {categories.map((category) => (
            <Link
              className="category-feature-card"
              to={`/shop?category=${category.slug}`}
              key={category.slug}
            >
              <div className="category-feature-media">
                <img src={category.imageUrl} alt={`${category.name} furniture`} loading="lazy" />
              </div>
              <div className="category-feature-body">
                <div className="category-feature-top">
                  <span>{category.pieceCount} pieces</span>
                  <FiArrowUpRight aria-hidden="true" />
                </div>
                <h2>{category.name}</h2>
                <p>{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  FiCheck,
  FiPlus,
  FiSearch,
  FiShoppingBag,
  FiSliders,
  FiX,
} from "react-icons/fi";
import { useStore } from "../context/StoreContext.jsx";

function formatPrice(amount) {
  return `$${Number(amount).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialProductSlug = searchParams.get("product") || "";

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalQty, setModalQty] = useState(1);

  const { addToCart } = useStore();

  useEffect(() => {
    const paramCat = searchParams.get("category") || "all";
    setActiveCategory(paramCat);
  }, [searchParams]);

  useEffect(() => {
    let ignore = false;
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => {
        if (!ignore && Array.isArray(data)) {
          setCategories(data);
        }
      })
      .catch(() => {});
    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");
    const params = new URLSearchParams();
    if (activeCategory && activeCategory !== "all") {
      params.set("category", activeCategory);
    }
    if (searchQuery.trim()) {
      params.set("search", searchQuery.trim());
    }
    if (sortBy) {
      params.set("sort", sortBy);
    }

    fetch(`/api/products?${params.toString()}`)
      .then(async (res) => {
        if (!res.ok) throw new Error("Unable to load furniture catalog.");
        return res.json();
      })
      .then((data) => {
        if (!ignore) {
          setProducts(Array.isArray(data) ? data : []);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message || "Unable to load furniture catalog.");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [activeCategory, searchQuery, sortBy]);

  useEffect(() => {
    if (initialProductSlug && products.length > 0 && !selectedProduct) {
      const match = products.find((p) => p.slug === initialProductSlug);
      if (match) {
        setSelectedProduct(match);
        setModalQty(1);
      }
    }
  }, [initialProductSlug, products, selectedProduct]);

  function handleCategoryChange(slug) {
    setActiveCategory(slug);
    const next = new URLSearchParams(searchParams);
    next.delete("product");
    if (slug === "all") {
      next.delete("category");
    } else {
      next.set("category", slug);
    }
    setSearchParams(next);
  }

  function openQuickView(product) {
    setSelectedProduct(product);
    setModalQty(1);
  }

  function closeQuickView() {
    setSelectedProduct(null);
    if (searchParams.has("product")) {
      const next = new URLSearchParams(searchParams);
      next.delete("product");
      setSearchParams(next);
    }
  }

  const categoryTabs = useMemo(
    () => [{ slug: "all", name: "All pieces" }, ...categories],
    [categories],
  );

  return (
    <section className="shop-page page-shell">
      <div className="shop-header">
        <div>
          <span className="eyebrow">
            <span className="eyebrow-line" /> The collection
          </span>
          <h1>
            Furniture for <em>real living.</em>
          </h1>
          <p>
            Thoughtfully crafted pieces in solid timber, linen, and stoneware.
            Filter by room or search by material to find the right fit.
          </p>
        </div>
        <div className="shop-summary-count">
          <span>
            {loading ? "Loading…" : `${products.length} ${products.length === 1 ? "piece" : "pieces"}`}
          </span>
        </div>
      </div>

      <div className="shop-toolbar">
        <div className="shop-category-tabs" role="tablist" aria-label="Filter by category">
          {categoryTabs.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.slug}
              className={`filter-tab${activeCategory === cat.slug ? " is-active" : ""}`}
              onClick={() => handleCategoryChange(cat.slug)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="shop-controls">
          <div className="search-field">
            <FiSearch aria-hidden="true" />
            <label htmlFor="shop-search" className="visually-hidden">
              Search furniture
            </label>
            <input
              id="shop-search"
              type="search"
              placeholder="Search sofa, oak, linen…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear"
                aria-label="Clear search"
                onClick={() => setSearchQuery("")}
              >
                <FiX />
              </button>
            )}
          </div>

          <div className="sort-field">
            <FiSliders aria-hidden="true" />
            <label htmlFor="shop-sort" className="visually-hidden">
              Sort pieces
            </label>
            <select
              id="shop-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Featured first</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {error && (
        <div className="inline-alert" role="alert">
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="shop-grid">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div className="product-skeleton" key={n} aria-hidden="true" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="empty-state-box">
          <h3>No pieces match your filters.</h3>
          <p>Try clearing your search or exploring all rooms.</p>
          <button
            type="button"
            className="button button-dark"
            onClick={() => {
              setSearchQuery("");
              handleCategoryChange("all");
            }}
          >
            Show all furniture
          </button>
        </div>
      ) : (
        <div className="shop-grid">
          {products.map((product) => (
            <article className="shop-card" key={product.id}>
              <button
                type="button"
                className={`product-image ${product.tone || "sand"} shop-card-media`}
                onClick={() => openQuickView(product)}
                aria-label={`View details for ${product.name}`}
              >
                <img src={product.imageUrl} alt={product.name} loading="lazy" />
                {product.label && <span className="product-label">{product.label}</span>}
                <span className="product-quick-view">Quick view</span>
              </button>

              <div className="shop-card-body">
                <div className="product-meta">
                  <div>
                    <span className="product-category">{product.categoryName}</span>
                    <h3>
                      <button
                        type="button"
                        className="product-title-btn"
                        onClick={() => openQuickView(product)}
                      >
                        {product.name}
                      </button>
                    </h3>
                  </div>
                  <span className="product-price">{formatPrice(product.price)}</span>
                </div>

                <p className="shop-card-material">{product.material}</p>

                <div className="shop-card-actions">
                  <button
                    type="button"
                    className="button button-dark shop-add-btn"
                    disabled={product.stock <= 0}
                    onClick={() => addToCart(product, 1)}
                  >
                    <FiPlus aria-hidden="true" />
                    {product.stock > 0 ? "Add to bag" : "Out of stock"}
                  </button>
                  <button
                    type="button"
                    className="button button-outline shop-detail-btn"
                    onClick={() => openQuickView(product)}
                  >
                    Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {selectedProduct && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
          onClick={closeQuickView}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={closeQuickView}
              aria-label="Close product details"
            >
              <FiX />
            </button>
            <div className={`modal-media ${selectedProduct.tone || "sand"}`}>
              <img src={selectedProduct.imageUrl} alt={selectedProduct.name} />
            </div>
            <div className="modal-info">
              <span className="eyebrow">
                <span className="eyebrow-line" /> {selectedProduct.categoryName}
              </span>
              <h2 id="quick-view-title">{selectedProduct.name}</h2>
              <div className="modal-price-row">
                <strong>{formatPrice(selectedProduct.price)}</strong>
                <span className="stock-tag">
                  <FiCheck aria-hidden="true" />
                  {selectedProduct.stock > 0
                    ? `${selectedProduct.stock} ready to ship`
                    : "Currently sold out"}
                </span>
              </div>
              <p className="modal-description">{selectedProduct.description}</p>
              <dl className="modal-specs">
                <div>
                  <dt>Materials</dt>
                  <dd>{selectedProduct.material}</dd>
                </div>
                <div>
                  <dt>Dimensions</dt>
                  <dd>{selectedProduct.dimensions}</dd>
                </div>
              </dl>

              <div className="modal-actions">
                <div className="qty-stepper" aria-label="Quantity">
                  <button
                    type="button"
                    onClick={() => setModalQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span>{modalQty}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setModalQty((q) => Math.min(selectedProduct.stock || 1, q + 1))
                    }
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className="button button-dark modal-add-btn"
                  disabled={selectedProduct.stock <= 0}
                  onClick={() => {
                    addToCart(selectedProduct, modalQty);
                    closeQuickView();
                  }}
                >
                  <FiShoppingBag aria-hidden="true" />
                  Add to bag — {formatPrice(selectedProduct.price * modalQty)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

-- Run this script in MySQL Workbench to create and seed the FurniStore database

CREATE DATABASE IF NOT EXISTS furnistore_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE furnistore_db;

CREATE TABLE IF NOT EXISTS categories (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(64) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL,
  description VARCHAR(500) NOT NULL,
  piece_count INT NOT NULL DEFAULT 0,
  image_url VARCHAR(500) NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  name VARCHAR(160) NOT NULL,
  category_slug VARCHAR(64) NOT NULL,
  category_name VARCHAR(120) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  label VARCHAR(64),
  tone VARCHAR(32) NOT NULL DEFAULT 'sand',
  material VARCHAR(160) NOT NULL,
  dimensions VARCHAR(120) NOT NULL,
  description VARCHAR(800) NOT NULL,
  stock INT NOT NULL DEFAULT 10,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  image_url VARCHAR(500) NOT NULL,
  CONSTRAINT fk_product_category FOREIGN KEY (category_slug) REFERENCES categories(slug)
);

CREATE TABLE IF NOT EXISTS users (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(180) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  order_number VARCHAR(40) NOT NULL UNIQUE,
  user_id BIGINT NULL,
  customer_name VARCHAR(120) NOT NULL,
  customer_email VARCHAR(180) NOT NULL,
  shipping_address VARCHAR(255) NOT NULL,
  city VARCHAR(120) NOT NULL,
  postal_code VARCHAR(32) NOT NULL,
  subtotal DECIMAL(10, 2) NOT NULL,
  shipping_fee DECIMAL(10, 2) NOT NULL,
  total DECIMAL(10, 2) NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'Confirmed',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_order_user FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS order_items (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  order_id BIGINT NOT NULL,
  product_id BIGINT NOT NULL,
  product_name VARCHAR(160) NOT NULL,
  unit_price DECIMAL(10, 2) NOT NULL,
  quantity INT NOT NULL,
  CONSTRAINT fk_item_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(180) NOT NULL,
  topic VARCHAR(120) NOT NULL,
  order_reference VARCHAR(64),
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(180) NOT NULL UNIQUE,
  subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO categories (slug, name, description, piece_count, image_url) VALUES
  ('living-room', 'Living room', 'Deep sofas, lounge chairs, and low tables built for slow evenings.', 24, 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85'),
  ('dining', 'Dining', 'Solid oak tables and sculptural chairs for long, unhurried meals.', 18, 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85'),
  ('bedroom', 'Bedroom', 'Calm timber bed frames, nightstands, and linen textiles.', 16, 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85'),
  ('lighting', 'Lighting', 'Warm brass, ceramic, and paper-shade lamps for soft ambient light.', 12, 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=85'),
  ('storage', 'Storage', 'Minimal sideboards and modular shelving crafted in natural ash.', 14, 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=85')
ON DUPLICATE KEY UPDATE name = VALUES(name), description = VALUES(description);

INSERT INTO products (slug, name, category_slug, category_name, price, label, tone, material, dimensions, description, stock, featured, image_url) VALUES
  ('the-sunday-sofa', 'The Sunday Sofa', 'living-room', 'Living room', 1890.00, 'Bestseller', 'sand', 'Belgian linen & kiln-dried oak', '224 × 96 × 78 cm', 'Deep feather-wrapped cushions tailored in breathable Belgian linen on a solid white oak plinth.', 8, TRUE, 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=85'),
  ('forma-lounge-chair', 'Forma Lounge Chair', 'living-room', 'Living room', 740.00, 'Made to order', 'clay', 'Bouclé wool & smoked ash', '76 × 82 × 74 cm', 'A sculptural low-slung silhouette with generous armrests and tactile bouclé upholstery.', 12, TRUE, 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=85'),
  ('arlo-side-table', 'Arlo Side Table', 'living-room', 'Living room', 320.00, 'New arrival', 'cream', 'Solid European oak', '48 × 48 × 52 cm', 'Turned solid oak legs meet a softly beveled tray top—ideal beside a sofa or reading chair.', 19, TRUE, 'https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=1000&q=85'),
  ('atelier-dining-table', 'Atelier Dining Table', 'dining', 'Dining', 1450.00, 'Crafted in oak', 'sand', 'FSC-certified white oak', '210 × 95 × 75 cm', 'Seats eight comfortably with rounded chamfers and a matte plant-oil finish that ages gracefully.', 6, FALSE, 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=85'),
  ('sola-dining-chair-pair', 'Sola Dining Chair (Set of 2)', 'dining', 'Dining', 460.00, 'Pair', 'clay', 'Steamed beech & paper cord', '51 × 49 × 79 cm', 'Curved steam-bent backrest paired with a hand-woven Danish paper cord seat.', 14, FALSE, 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1000&q=85'),
  ('haven-platform-bed', 'Haven Platform Bed', 'bedroom', 'Bedroom', 1620.00, 'Bestseller', 'cream', 'Natural walnut & cotton canvas', '214 × 172 × 94 cm', 'Grounded joinery bed frame with an angled cushioned headboard for late-morning reading.', 5, FALSE, 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=85'),
  ('mira-nightstand', 'Mira Nightstand', 'bedroom', 'Bedroom', 410.00, 'New arrival', 'sand', 'Oiled ash veneer & solid brass', '50 × 40 × 54 cm', 'Single soft-close drawer with a recessed open shelf for books and bedside essentials.', 15, FALSE, 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=85'),
  ('koto-table-lamp', 'Koto Ceramic Lamp', 'lighting', 'Lighting', 210.00, 'Handmade', 'cream', 'Stoneware clay & linen shade', '32 × 32 × 46 cm', 'Wheel-thrown stoneware base glazed in warm chalk with a diffused oatmeal linen drum shade.', 22, FALSE, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=85'),
  ('veranda-credenza', 'Veranda Sideboard', 'storage', 'Storage', 1290.00, 'Limited batch', 'clay', 'Rift-cut white oak & cane', '165 × 45 × 76 cm', 'Woven rattan sliding doors conceal adjustable shelves and integrated cable pass-throughs.', 4, FALSE, 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=85')
ON DUPLICATE KEY UPDATE name = VALUES(name), price = VALUES(price), stock = VALUES(stock);

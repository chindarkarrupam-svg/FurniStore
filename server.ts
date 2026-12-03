import express, { type Request, type Response } from "express";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3000;
const TOKEN_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex");
const FREE_SHIPPING_THRESHOLD = 500;
const FLAT_SHIPPING_FEE = 45;

interface CategoryRecord {
  id: number;
  slug: string;
  name: string;
  description: string;
  pieceCount: number;
  imageUrl: string;
}

interface ProductRecord {
  id: number;
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  price: number;
  label: string;
  tone: string;
  material: string;
  dimensions: string;
  description: string;
  stock: number;
  featured: boolean;
  imageUrl: string;
}

interface UserRecord {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

interface OrderItemRecord {
  id: number;
  productId: number;
  productName: string;
  unitPrice: number;
  quantity: number;
}

interface OrderRecord {
  id: number;
  orderNumber: string;
  userId: number | null;
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  city: string;
  postalCode: string;
  subtotal: number;
  shippingFee: number;
  total: number;
  status: string;
  createdAt: string;
  items: OrderItemRecord[];
}

interface ContactRecord {
  id: number;
  name: string;
  email: string;
  topic: string;
  orderReference: string | null;
  message: string;
  createdAt: string;
}

const categories: CategoryRecord[] = [
  {
    id: 1,
    slug: "living-room",
    name: "Living room",
    description: "Deep sofas, lounge chairs, and low tables built for slow evenings.",
    pieceCount: 24,
    imageUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 2,
    slug: "dining",
    name: "Dining",
    description: "Solid oak tables and sculptural chairs for long, unhurried meals.",
    pieceCount: 18,
    imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 3,
    slug: "bedroom",
    name: "Bedroom",
    description: "Calm timber bed frames, nightstands, and linen textiles.",
    pieceCount: 16,
    imageUrl: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 4,
    slug: "lighting",
    name: "Lighting",
    description: "Warm brass, ceramic, and paper-shade lamps for soft ambient light.",
    pieceCount: 12,
    imageUrl: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 5,
    slug: "storage",
    name: "Storage",
    description: "Minimal sideboards and modular shelving crafted in natural ash.",
    pieceCount: 14,
    imageUrl: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=85",
  },
];

const products: ProductRecord[] = [
  {
    id: 1,
    slug: "the-sunday-sofa",
    name: "The Sunday Sofa",
    categorySlug: "living-room",
    categoryName: "Living room",
    price: 1890,
    label: "Bestseller",
    tone: "sand",
    material: "Belgian linen & kiln-dried oak",
    dimensions: "224 × 96 × 78 cm",
    description: "Deep feather-wrapped cushions tailored in breathable Belgian linen on a solid white oak plinth.",
    stock: 8,
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 2,
    slug: "forma-lounge-chair",
    name: "Forma Lounge Chair",
    categorySlug: "living-room",
    categoryName: "Living room",
    price: 740,
    label: "Made to order",
    tone: "clay",
    material: "Bouclé wool & smoked ash",
    dimensions: "76 × 82 × 74 cm",
    description: "A sculptural low-slung silhouette with generous armrests and tactile bouclé upholstery.",
    stock: 12,
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 3,
    slug: "arlo-side-table",
    name: "Arlo Side Table",
    categorySlug: "living-room",
    categoryName: "Living room",
    price: 320,
    label: "New arrival",
    tone: "cream",
    material: "Solid European oak",
    dimensions: "48 × 48 × 52 cm",
    description: "Turned solid oak legs meet a softly beveled tray top—ideal beside a sofa or reading chair.",
    stock: 19,
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 4,
    slug: "atelier-dining-table",
    name: "Atelier Dining Table",
    categorySlug: "dining",
    categoryName: "Dining",
    price: 1450,
    label: "Crafted in oak",
    tone: "sand",
    material: "FSC-certified white oak",
    dimensions: "210 × 95 × 75 cm",
    description: "Seats eight comfortably with rounded chamfers and a matte plant-oil finish that ages gracefully.",
    stock: 6,
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 5,
    slug: "sola-dining-chair-pair",
    name: "Sola Dining Chair (Set of 2)",
    categorySlug: "dining",
    categoryName: "Dining",
    price: 460,
    label: "Pair",
    tone: "clay",
    material: "Steamed beech & paper cord",
    dimensions: "51 × 49 × 79 cm",
    description: "Curved steam-bent backrest paired with a hand-woven Danish paper cord seat.",
    stock: 14,
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 6,
    slug: "haven-platform-bed",
    name: "Haven Platform Bed",
    categorySlug: "bedroom",
    categoryName: "Bedroom",
    price: 1620,
    label: "Bestseller",
    tone: "cream",
    material: "Natural walnut & cotton canvas",
    dimensions: "214 × 172 × 94 cm",
    description: "Grounded joinery bed frame with an angled cushioned headboard for late-morning reading.",
    stock: 5,
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 7,
    slug: "mira-nightstand",
    name: "Mira Nightstand",
    categorySlug: "bedroom",
    categoryName: "Bedroom",
    price: 410,
    label: "New arrival",
    tone: "sand",
    material: "Oiled ash veneer & solid brass",
    dimensions: "50 × 40 × 54 cm",
    description: "Single soft-close drawer with a recessed open shelf for books and bedside essentials.",
    stock: 15,
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 8,
    slug: "koto-table-lamp",
    name: "Koto Ceramic Lamp",
    categorySlug: "lighting",
    categoryName: "Lighting",
    price: 210,
    label: "Handmade",
    tone: "cream",
    material: "Stoneware clay & linen shade",
    dimensions: "32 × 32 × 46 cm",
    description: "Wheel-thrown stoneware base glazed in warm chalk with a diffused oatmeal linen drum shade.",
    stock: 22,
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 9,
    slug: "veranda-credenza",
    name: "Veranda Sideboard",
    categorySlug: "storage",
    categoryName: "Storage",
    price: 1290,
    label: "Limited batch",
    tone: "clay",
    material: "Rift-cut white oak & cane",
    dimensions: "165 × 45 × 76 cm",
    description: "Woven rattan sliding doors conceal adjustable shelves and integrated cable pass-throughs.",
    stock: 4,
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=85",
  },
];

const users: UserRecord[] = [];
const orders: OrderRecord[] = [];
const contactMessages: ContactRecord[] = [];
const newsletterEmails = new Set<string>();

let nextUserId = 1;
let nextOrderId = 1;
let nextOrderItemId = 1;
let nextContactId = 1;

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const keyBuf = Buffer.from(keyHex, "hex");
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derivedBuf.length) return false;
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}

function createToken(userId: number, email: string): string {
  const exp = Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7;
  const payload = Buffer.from(`${userId}:${email}:${exp}`, "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", TOKEN_SECRET).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

function verifyToken(authHeader?: string): number | null {
  if (!authHeader || !authHeader.startsWith("Bearer ")) return null;
  const token = authHeader.slice("Bearer ".length).trim();
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac("sha256", TOKEN_SECRET).update(payload).digest("base64url");
  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }
  const decoded = Buffer.from(payload, "base64url").toString("utf8");
  const fields = decoded.split(":");
  if (fields.length !== 3) return null;
  const exp = Number(fields[2]);
  if (!Number.isFinite(exp) || Math.floor(Date.now() / 1000) > exp) return null;
  const uid = Number(fields[0]);
  return Number.isInteger(uid) ? uid : null;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const app = express();
app.use(express.json({ limit: "1mb" }));

app.get("/api/categories", (_req: Request, res: Response) => {
  res.json(categories);
});

app.get("/api/products", (req: Request, res: Response) => {
  const category = typeof req.query.category === "string" ? req.query.category.trim() : "";
  const search = typeof req.query.search === "string" ? req.query.search.trim().toLowerCase() : "";
  const sort = typeof req.query.sort === "string" ? req.query.sort.trim() : "featured";

  let result = products.filter((p) => {
    const matchesCategory = !category || category === "all" || p.categorySlug === category;
    const matchesSearch =
      !search ||
      p.name.toLowerCase().includes(search) ||
      p.material.toLowerCase().includes(search) ||
      p.categoryName.toLowerCase().includes(search);
    return matchesCategory && matchesSearch;
  });

  if (sort === "price-asc") {
    result = [...result].sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    result = [...result].sort((a, b) => b.price - a.price);
  } else {
    result = [...result].sort((a, b) => Number(b.featured) - Number(a.featured) || a.id - b.id);
  }

  res.json(result);
});

app.get("/api/products/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);
  if (!product) {
    res.status(404).json({ error: "Product not found." });
    return;
  }
  res.json(product);
});

app.post("/api/auth/register", (req: Request, res: Response) => {
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = typeof req.body?.password === "string" ? req.body.password : "";

  if (name.length < 2 || name.length > 120) {
    res.status(400).json({ error: "Please enter your full name (at least 2 characters)." });
    return;
  }
  if (!isValidEmail(email)) {
    res.status(400).json({ error: "Please enter a valid email address." });
    return;
  }
  if (password.length < 6 || password.length > 120) {
    res.status(400).json({ error: "Password must be between 6 and 120 characters." });
    return;
  }
  if (users.some((u) => u.email === email)) {
    res.status(409).json({ error: "An account with this email already exists." });
    return;
  }

  const user: UserRecord = {
    id: nextUserId++,
    name,
    email,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  users.push(user);

  const token = createToken(user.id, user.email);
  res.status(201).json({
    token,
    user: { id: user.id, name: user.name, email: user.email },
  });
});

app.post("/api/auth/login", (req: Request, res: Response) => {
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = typeof req.body?.password === "string" ? req.body.password : "";

  const user = users.find((u) => u.email === email);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    res.status(401).json({ error: "Invalid email or password." });
    return;
  }

  const token = createToken(user.id, user.email);
  res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email },
  });
});

app.get("/api/auth/me", (req: Request, res: Response) => {
  const userId = verifyToken(req.headers.authorization);
  if (!userId) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const user = users.find((u) => u.id === userId);
  if (!user) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  res.json({ user: { id: user.id, name: user.name, email: user.email } });
});

app.get("/api/orders", (req: Request, res: Response) => {
  const userId = verifyToken(req.headers.authorization);
  if (!userId) {
    res.status(401).json({ error: "Sign in to view your orders." });
    return;
  }
  const userOrders = orders.filter((o) => o.userId === userId).reverse();
  res.json(userOrders);
});

app.post("/api/orders", (req: Request, res: Response) => {
  const userId = verifyToken(req.headers.authorization);
  const customerName = typeof req.body?.customerName === "string" ? req.body.customerName.trim() : "";
  const customerEmail = typeof req.body?.customerEmail === "string" ? req.body.customerEmail.trim().toLowerCase() : "";
  const shippingAddress = typeof req.body?.shippingAddress === "string" ? req.body.shippingAddress.trim() : "";
  const city = typeof req.body?.city === "string" ? req.body.city.trim() : "";
  const postalCode = typeof req.body?.postalCode === "string" ? req.body.postalCode.trim() : "";
  const rawItems = Array.isArray(req.body?.items) ? req.body.items : [];

  if (!customerName || !isValidEmail(customerEmail) || !shippingAddress || !city || !postalCode) {
    res.status(400).json({ error: "Please complete all shipping fields with a valid email." });
    return;
  }
  if (rawItems.length === 0) {
    res.status(400).json({ error: "Your bag is empty." });
    return;
  }

  const orderItems: OrderItemRecord[] = [];
  let subtotal = 0;

  for (const rawItem of rawItems) {
    const productId = Number(rawItem?.productId);
    const quantity = Number(rawItem?.quantity);
    if (!Number.isInteger(productId) || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      res.status(400).json({ error: "Invalid item quantity." });
      return;
    }
    const product = products.find((p) => p.id === productId);
    if (!product) {
      res.status(400).json({ error: `Product #${productId} not found.` });
      return;
    }
    if (product.stock < quantity) {
      res.status(400).json({ error: `Only ${product.stock} left in stock for ${product.name}.` });
      return;
    }
    orderItems.push({
      id: nextOrderItemId++,
      productId: product.id,
      productName: product.name,
      unitPrice: product.price,
      quantity,
    });
    subtotal += product.price * quantity;
  }

  // Decrement stock only after validating every line item
  for (const item of orderItems) {
    const product = products.find((p) => p.id === item.productId);
    if (product) product.stock -= item.quantity;
  }

  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
  const order: OrderRecord = {
    id: nextOrderId++,
    orderNumber: `FS-${crypto.randomBytes(4).toString("hex").toUpperCase()}`,
    userId,
    customerName,
    customerEmail,
    shippingAddress,
    city,
    postalCode,
    subtotal,
    shippingFee,
    total: subtotal + shippingFee,
    status: "Confirmed",
    createdAt: new Date().toISOString(),
    items: orderItems,
  };
  orders.push(order);
  res.status(201).json(order);
});

app.post("/api/contact", (req: Request, res: Response) => {
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const topic = typeof req.body?.topic === "string" ? req.body.topic.trim() : "";
  const orderReference = typeof req.body?.orderReference === "string" ? req.body.orderReference.trim() : null;
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";

  if (!name || !isValidEmail(email) || !topic || message.length < 10) {
    res.status(400).json({ error: "Please complete your name, valid email, topic, and a message of at least 10 characters." });
    return;
  }

  const record: ContactRecord = {
    id: nextContactId++,
    name,
    email,
    topic,
    orderReference: orderReference || null,
    message,
    createdAt: new Date().toISOString(),
  };
  contactMessages.push(record);
  res.status(201).json({
    id: record.id,
    message: "Thanks for reaching out. Our care team will reply within one business day.",
  });
});

app.post("/api/newsletter", (req: Request, res: Response) => {
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  if (!isValidEmail(email)) {
    res.status(400).json({ error: "Please enter a valid email address." });
    return;
  }
  if (newsletterEmails.has(email)) {
    res.json({ message: "You’re already on our welcome list." });
    return;
  }
  newsletterEmails.add(email);
  res.status(201).json({
    message: "Welcome home — check your inbox for 10% off your first order.",
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`FurniStore server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

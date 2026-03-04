import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("smartcompare.db");
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

// Initialize Database Schema
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT,
    name TEXT
  );

  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE,
    slug TEXT UNIQUE
  );

  CREATE TABLE IF NOT EXISTS vendors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE,
    logo_url TEXT,
    base_url TEXT
  );

  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category_id INTEGER,
    title TEXT,
    description TEXT,
    image_url TEXT,
    specs TEXT,
    FOREIGN KEY(category_id) REFERENCES categories(id)
  );

  CREATE TABLE IF NOT EXISTS product_prices (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER,
    vendor_id INTEGER,
    price REAL,
    currency TEXT DEFAULT 'USD',
    affiliate_url TEXT,
    rating REAL,
    shipping_info TEXT,
    last_updated DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(product_id) REFERENCES products(id),
    FOREIGN KEY(vendor_id) REFERENCES vendors(id)
  );

  CREATE TABLE IF NOT EXISTS click_tracking (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER,
    vendor_id INTEGER,
    user_id INTEGER,
    clicked_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(product_id) REFERENCES products(id),
    FOREIGN KEY(vendor_id) REFERENCES vendors(id)
  );

  CREATE TABLE IF NOT EXISTS wishlist (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    product_id INTEGER,
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(product_id) REFERENCES products(id)
  );
`);

// Seed Data if empty
const categoryCount = db.prepare("SELECT COUNT(*) as count FROM categories").get() as { count: number };
if (categoryCount.count === 0) {
  const insertCategory = db.prepare("INSERT INTO categories (name, slug) VALUES (?, ?)");
  insertCategory.run("Electronics", "electronics");
  insertCategory.run("Fashion", "fashion");
  insertCategory.run("Home Appliances", "appliances");

  const insertVendor = db.prepare("INSERT INTO vendors (name, logo_url, base_url) VALUES (?, ?, ?)");
  insertVendor.run("Amazon", "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg", "https://amazon.com");
  insertVendor.run("Flipkart", "https://upload.wikimedia.org/wikipedia/en/2/24/Flipkart_logo.png", "https://flipkart.com");
  insertVendor.run("eBay", "https://upload.wikimedia.org/wikipedia/commons/1/1b/EBay_logo.svg", "https://ebay.com");
  insertVendor.run("Myntra", "https://upload.wikimedia.org/wikipedia/commons/d/d5/Myntra_logo.png", "https://myntra.com");

  const insertProduct = db.prepare("INSERT INTO products (category_id, title, description, image_url, specs) VALUES (?, ?, ?, ?, ?)");
  const p1 = insertProduct.run(1, "iPhone 15 Pro", "The latest iPhone with titanium design.", "https://picsum.photos/seed/iphone/400/400", '{"Display": "6.1-inch", "Chip": "A17 Pro"}');
  const p2 = insertProduct.run(1, "Sony WH-1000XM5", "Industry-leading noise canceling headphones.", "https://picsum.photos/seed/sony/400/400", '{"Battery": "30 hours", "Noise Canceling": "Yes"}');
  const p3 = insertProduct.run(1, "MacBook Air M2", "Supercharged by M2 chip, thin and light laptop.", "https://picsum.photos/seed/macbook/400/400", '{"Processor": "M2", "RAM": "8GB", "Storage": "256GB"}');
  const p4 = insertProduct.run(2, "Nike Air Jordan 1", "Classic basketball shoes with iconic design.", "https://picsum.photos/seed/nike/400/400", '{"Material": "Leather", "Style": "High-top"}');
  const p5 = insertProduct.run(3, "Dyson V15 Detect", "Powerful cordless vacuum with laser illumination.", "https://picsum.photos/seed/dyson/400/400", '{"Run time": "60 min", "Weight": "3kg"}');
  const p6 = insertProduct.run(1, "Samsung S24 Ultra", "The ultimate Galaxy AI experience.", "https://picsum.photos/seed/samsung/400/400", '{"Display": "6.8-inch", "Camera": "200MP"}');

  const insertPrice = db.prepare("INSERT INTO product_prices (product_id, vendor_id, price, affiliate_url, rating, shipping_info) VALUES (?, ?, ?, ?, ?, ?)");
  
  // iPhone Prices
  insertPrice.run(p1.lastInsertRowid, 1, 999.00, "https://amazon.com/iphone15", 4.8, "Free Shipping");
  insertPrice.run(p1.lastInsertRowid, 2, 989.00, "https://flipkart.com/iphone15", 4.7, "Express Delivery");
  insertPrice.run(p1.lastInsertRowid, 3, 1010.00, "https://ebay.com/iphone15", 4.5, "$10 Shipping");

  // Sony Prices
  insertPrice.run(p2.lastInsertRowid, 1, 348.00, "https://amazon.com/sony-xm5", 4.9, "Prime Delivery");
  insertPrice.run(p2.lastInsertRowid, 2, 355.00, "https://flipkart.com/sony-xm5", 4.8, "Free Shipping");

  // MacBook Prices
  insertPrice.run(p3.lastInsertRowid, 1, 1099.00, "https://amazon.com/macbook-m2", 4.8, "Free Shipping");
  insertPrice.run(p3.lastInsertRowid, 3, 1050.00, "https://ebay.com/macbook-m2", 4.6, "$20 Shipping");

  // Nike Prices
  insertPrice.run(p4.lastInsertRowid, 1, 170.00, "https://amazon.com/nike-jordan", 4.7, "Free Shipping");
  insertPrice.run(p4.lastInsertRowid, 4, 165.00, "https://myntra.com/nike-jordan", 4.9, "Free Delivery");

  // Dyson Prices
  insertPrice.run(p5.lastInsertRowid, 1, 749.00, "https://amazon.com/dyson-v15", 4.8, "Free Shipping");
  insertPrice.run(p5.lastInsertRowid, 2, 730.00, "https://flipkart.com/dyson-v15", 4.7, "Standard Delivery");

  // Samsung Prices
  insertPrice.run(p6.lastInsertRowid, 1, 1299.00, "https://amazon.com/s24-ultra", 4.9, "Free Shipping");
  insertPrice.run(p6.lastInsertRowid, 2, 1280.00, "https://flipkart.com/s24-ultra", 4.8, "Express Delivery");
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/products", (req, res) => {
    const query = req.query.q as string;
    let products;
    if (query) {
      products = db.prepare(`
        SELECT p.*, MIN(pp.price) as min_price, MAX(pp.rating) as max_rating 
        FROM products p 
        JOIN product_prices pp ON p.id = pp.product_id 
        WHERE p.title LIKE ? OR p.description LIKE ?
        GROUP BY p.id
      `).all(`%${query}%`, `%${query}%`);
    } else {
      products = db.prepare(`
        SELECT p.*, MIN(pp.price) as min_price, MAX(pp.rating) as max_rating 
        FROM products p 
        JOIN product_prices pp ON p.id = pp.product_id 
        GROUP BY p.id
      `).all();
    }
    res.json(products);
  });

  app.get("/api/products/:id", (req, res) => {
    const product = db.prepare("SELECT * FROM products WHERE id = ?").get(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });

    const prices = db.prepare(`
      SELECT pp.*, v.name as vendor_name, v.logo_url as vendor_logo 
      FROM product_prices pp 
      JOIN vendors v ON pp.vendor_id = v.id 
      WHERE pp.product_id = ?
      ORDER BY pp.price ASC
    `).all(req.params.id);

    res.json({ ...product, prices });
  });

  app.post("/api/track-click", (req, res) => {
    const { product_id, vendor_id, user_id } = req.body;
    db.prepare("INSERT INTO click_tracking (product_id, vendor_id, user_id) VALUES (?, ?, ?)")
      .run(product_id, vendor_id, user_id || null);
    res.json({ success: true });
  });

  app.get("/api/categories", (req, res) => {
    const categories = db.prepare("SELECT * FROM categories").all();
    res.json(categories);
  });

  app.post("/api/smart-suggest", async (req, res) => {
    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ error: "Prompt is required" });

    try {
      // Fetch all products to give context to Gemini
      const products = db.prepare(`
        SELECT p.id, p.title, p.description, MIN(pp.price) as price 
        FROM products p 
        JOIN product_prices pp ON p.id = pp.product_id 
        GROUP BY p.id
      `).all();

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are a helpful shopping assistant for SmartCompare. 
        Based on the user's query: "${prompt}", recommend the best product from our catalog.
        
        Catalog: ${JSON.stringify(products)}
        
        Respond in JSON format:
        {
          "reasoning": "Why you recommended this",
          "product_id": number,
          "product_title": "Title",
          "message": "A friendly message to the user"
        }`,
        config: {
          responseMimeType: "application/json"
        }
      });

      res.json(JSON.parse(response.text || "{}"));
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Failed to get suggestion" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

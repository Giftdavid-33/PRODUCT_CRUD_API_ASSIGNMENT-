const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Parse incoming JSON request bodies
app.use(express.json());

// ---------------------------------------------------------------
// In-memory storage (data is lost when the server restarts)
// ---------------------------------------------------------------
let products = [];
let nextId = 1;

// ---------------------------------------------------------------
// Helper: validate product fields
// Returns an error message string, or null if the data is valid.
// ---------------------------------------------------------------
function validateProduct(data, { partial = false } = {}) {
  const { name, price, description, quantity } = data;

  if (!partial) {
    if (!name || typeof name !== "string" || name.trim() === "") {
      return "name is required and must be a non-empty string";
    }
    if (price === undefined) {
      return "price is required";
    }
  }

  if (name !== undefined && (typeof name !== "string" || name.trim() === "")) {
    return "name must be a non-empty string";
  }
  if (price !== undefined && (typeof price !== "number" || price < 0)) {
    return "price must be a number greater than or equal to 0";
  }
  if (description !== undefined && typeof description !== "string") {
    return "description must be a string";
  }
  if (quantity !== undefined && (!Number.isInteger(quantity) || quantity < 0)) {
    return "quantity must be a whole number greater than or equal to 0";
  }

  return null;
}

// ---------------------------------------------------------------
// ROUTES
// ---------------------------------------------------------------

// 1. CREATE a product
// POST /products
app.post("/products", (req, res) => {
  const error = validateProduct(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  const { name, price, description = "", quantity = 0 } = req.body;
  const now = new Date().toISOString();

  const product = {
    id: nextId++,
    name: name.trim(),
    description,
    price,
    quantity,
    createdAt: now,
    updatedAt: now,
  };

  products.push(product);
  res.status(201).json(product);
});

// 2. GET all products
// GET /products
app.get("/products", (req, res) => {
  res.status(200).json(products);
});

// 3. GET a single product by ID
// GET /products/:id
app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ error: `Product with id ${req.params.id} not found` });
  }

  res.status(200).json(product);
});

// 4. UPDATE a product by ID
// PUT /products/:id   (only the fields you send are changed)
app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Product with id ${req.params.id} not found` });
  }

  const error = validateProduct(req.body, { partial: true });
  if (error) {
    return res.status(400).json({ error });
  }

  const current = products[index];
  const updated = {
    ...current,
    ...req.body,
    id: current.id, // the ID can never be changed
    name: req.body.name !== undefined ? req.body.name.trim() : current.name,
    createdAt: current.createdAt,
    updatedAt: new Date().toISOString(),
  };

  products[index] = updated;
  res.status(200).json(updated);
});

// 5. DELETE a product by ID
// DELETE /products/:id
app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Product with id ${req.params.id} not found` });
  }

  const [deleted] = products.splice(index, 1);
  res.status(200).json({ message: "Product deleted", product: deleted });
});

// ---------------------------------------------------------------
// Fallback for unknown routes
// ---------------------------------------------------------------
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// ---------------------------------------------------------------
// Error handler (for example, malformed JSON in the request body)
// ---------------------------------------------------------------
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON in request body" });
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

// ---------------------------------------------------------------
// Start the server
// ---------------------------------------------------------------
app.listen(PORT, () => {
  console.log(`Product CRUD API running at http://localhost:${PORT}`);
});

module.exports = app;

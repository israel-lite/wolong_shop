// Import packages
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");

// Load environment variables
dotenv.config();

// Load Swagger file
const swaggerDocument = YAML.load("./swagger.yaml");

// Create app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve Swagger UI
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Fake database
let shops = [];
let idCounter = 1;

// Routes
app.get("/", (req, res) => {
  res.json({ message: "Welcome to Wolong's Shop API  - visit /docs for Swagger UI" });
});

app.post("/shop", (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: "Title is required!" });

  const newShop = {
    id: idCounter++,
    title,
    created_at: new Date(),
    sold: false,
  };

  shops.push(newShop);
  res.status(201).json(newShop);
});

app.get("/shops", (req, res) => {
  res.json(shops);
});

// Start server
app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
  console.log(`Swagger UI available at http://localhost:${PORT}/docs`);
});


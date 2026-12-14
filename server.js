
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { createClient } = require("@supabase/supabase-js");

const app = express();

app.use(cors());
app.use(express.json());

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Make Supabase available to API routes
app.locals.supabase = supabase;

// Test API
app.get("/", (req, res) => {
  res.json({
    message: "JKJM Hardware Product API is running!"
  });
});

// Product routes
const productRoutes = require("./routes/productRoutes");
app.use("/api/products", productRoutes);

// Category route
app.get("/api/categories", async (req, res) => {
  const { data, error } = await supabase
    .from("product_category")
    .select("*")
    .order("category_name");

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});


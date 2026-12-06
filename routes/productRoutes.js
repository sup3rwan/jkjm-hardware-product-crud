
const express = require("express");
const router = express.Router();

// GET all products + search
router.get("/", async (req, res) => {
  try {
    const supabase = req.app.locals.supabase;
    const search = req.query.search || "";

    let query = supabase
      .from("product")
      .select("*")
      .order("product_id", { ascending: true });

    if (search.trim()) {
      query = query.ilike("product_name", `%${search.trim()}%`);
    }

    const { data, error } = await query;

    if (error) throw error;

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET one product by ID
router.get("/:id", async (req, res) => {
  try {
    const supabase = req.app.locals.supabase;
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "Invalid product ID." });
    }

    const { data, error } = await supabase
      .from("product")
      .select("*")
      .eq("product_id", id)
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return res.status(404).json({ error: "Product not found." });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST add a product
router.post("/", async (req, res) => {
  try {
    const supabase = req.app.locals.supabase;

    const {
      category_id,
      product_name,
      product_description,
      unit_price,
      stock_quantity,
      product_image,
      product_status
    } = req.body;

    if (
      !category_id ||
      !product_name ||
      unit_price === undefined ||
      stock_quantity === undefined
    ) {
      return res.status(400).json({
        error: "Category, product name, price, and stock quantity are required."
      });
    }

    const categoryId = Number(category_id);
    const price = Number(unit_price);
    const stock = Number(stock_quantity);

    if (!Number.isInteger(categoryId) || categoryId <= 0) {
      return res.status(400).json({ error: "Invalid category ID." });
    }

    if (!Number.isFinite(price) || price < 0) {
      return res.status(400).json({ error: "Price must be zero or greater." });
    }

    if (!Number.isInteger(stock) || stock < 0) {
      return res.status(400).json({ error: "Stock must be a non-negative whole number." });
    }

    const allowedStatuses = ["Active", "Inactive", "Discontinued"];
    const status = product_status || "Active";

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ error: "Invalid product status." });
    }

    const { data, error } = await supabase
      .from("product")
      .insert([{
        category_id: categoryId,
        product_name: product_name.trim(),
        product_description: product_description || null,
        unit_price: price,
        stock_quantity: stock,
        product_image: product_image || null,
        product_status: status
      }])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({
      message: "Product added successfully.",
      product: data
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update a product
router.put("/:id", async (req, res) => {
  try {
    const supabase = req.app.locals.supabase;
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "Invalid product ID." });
    }

    const {
      category_id,
      product_name,
      product_description,
      unit_price,
      stock_quantity,
      product_image,
      product_status
    } = req.body;

    const updates = {};

    if (category_id !== undefined) {
      const value = Number(category_id);
      if (!Number.isInteger(value) || value <= 0) {
        return res.status(400).json({ error: "Invalid category ID." });
      }
      updates.category_id = value;
    }

    if (product_name !== undefined) {
      if (typeof product_name !== "string" || !product_name.trim()) {
        return res.status(400).json({ error: "Product name cannot be empty." });
      }
      updates.product_name = product_name.trim();
    }

    if (product_description !== undefined) {
      updates.product_description = product_description || null;
    }

    if (unit_price !== undefined) {
      const value = Number(unit_price);
      if (!Number.isFinite(value) || value < 0) {
        return res.status(400).json({ error: "Invalid product price." });
      }
      updates.unit_price = value;
    }

    if (stock_quantity !== undefined) {
      const value = Number(stock_quantity);
      if (!Number.isInteger(value) || value < 0) {
        return res.status(400).json({ error: "Invalid stock quantity." });
      }
      updates.stock_quantity = value;
    }

    if (product_image !== undefined) {
      updates.product_image = product_image || null;
    }

    if (product_status !== undefined) {
      const allowedStatuses = ["Active", "Inactive", "Discontinued"];
      if (!allowedStatuses.includes(product_status)) {
        return res.status(400).json({ error: "Invalid product status." });
      }
      updates.product_status = product_status;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: "No update fields provided." });
    }

    const { data, error } = await supabase
      .from("product")
      .update(updates)
      .eq("product_id", id)
      .select()
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return res.status(404).json({ error: "Product not found." });
    }

    res.json({
      message: "Product updated successfully.",
      product: data
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE a product
router.delete("/:id", async (req, res) => {
  try {
    const supabase = req.app.locals.supabase;
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "Invalid product ID." });
    }

    const { data, error } = await supabase
      .from("product")
      .delete()
      .eq("product_id", id)
      .select()
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return res.status(404).json({ error: "Product not found." });
    }

    res.json({ message: "Product deleted successfully." });
  } catch (error) {
    res.status(500).json({
      error: error.message,
      note: "If this product is already used in an order, the database may prevent its deletion."
    });
  }
});

module.exports = router;

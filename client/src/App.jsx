
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";


const API = import.meta.env.DEV
  ? "http://localhost:5000"
  : "";

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activePage, setActivePage] = useState("dashboard");

  const emptyForm = {
    category_id: "",
    product_name: "",
    product_description: "",
    unit_price: "",
    stock_quantity: "",
    product_image: "",
    product_status: "Active",
  };

  const [form, setForm] = useState(emptyForm);

  async function loadData() {
    try {
      setLoading(true);
      setError("");

      const [productResponse, categoryResponse] = await Promise.all([
        axios.get(`${API}/api/products`),
        axios.get(`${API}/api/categories`),
      ]);

      setProducts(productResponse.data);
      setCategories(categoryResponse.data);
    } catch (err) {
      setError(err.response?.data?.error || "Unable to load data.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);
  
const filteredProducts = products.filter((product) =>
  String(product.product_name || "")
    .toLowerCase()
    .includes(search.toLowerCase())
);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function openAddForm() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
    setSelectedProduct(null);
  }

  function openEditForm(product) {
    setEditingId(product.product_id);
    setForm({
      category_id: product.category_id,
      product_name: product.product_name,
      product_description: product.product_description || "",
      unit_price: product.unit_price,
      stock_quantity: product.stock_quantity,
      product_image: product.product_image || "",
      product_status: product.product_status,
    });
    setShowForm(true);
    setSelectedProduct(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const payload = {
        ...form,
        category_id: Number(form.category_id),
        unit_price: Number(form.unit_price),
        stock_quantity: Number(form.stock_quantity),
      };

      if (editingId) {
        await axios.put(`${API}/api/products/${editingId}`, payload);
        alert("Product updated successfully!");
      } else {
        await axios.post(`${API}/api/products`, payload);
        alert("Product added successfully!");
      }

      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);
      await loadData();
    } catch (err) {
      alert(err.response?.data?.error || "Unable to save product.");
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await axios.delete(`${API}/api/products/${id}`);
      alert("Product deleted successfully!");
      setSelectedProduct(null);
      await loadData();
    } catch (err) {
      alert(err.response?.data?.error || "Unable to delete product.");
    }
  }

  const totalStock = products.reduce(
    (total, product) => total + Number(product.stock_quantity),
    0
  );

  const activeProducts = products.filter(
    (product) => product.product_status === "Active"
  ).length;

  return (
    <div className="app">
      {/* HORIZONTAL HEADER */}
      <header className="site-header">
        <div className="header-inner">
          <div className="brand">
            <div className="brand-icon">J</div>
            <div>
              <h2>JKJM Hardware</h2>
              <p>Management System</p>
            </div>
          </div>


          <nav className="main-nav">
            <button
              className={`nav-link ${activePage === "dashboard" ? "active" : ""
                }`}
              onClick={() => setActivePage("dashboard")}
            >
              Dashboard
            </button>

            <button
              className={`nav-link ${activePage === "products" ? "active" : ""
                }`}
              onClick={() => setActivePage("products")}
            >
              Products
            </button>
          </nav>

          <div className="connection-status">
            <span className="status-dot"></span>
            Database connected
          </div>
        </div>
      </header>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">INVENTORY MANAGEMENT</p>
            <h1>
              {activePage === "dashboard"
                ? "Dashboard"
                : "Product Inventory"}
            </h1>
          </div>

          <button
            className="primary-button"
            onClick={() => {
              setActivePage("products");
              openAddForm();
            }}
          >
            + Add Product
          </button>
        </header>

        {activePage === "dashboard" && (
          <section className="stats" id="dashboard">
            <div className="stat-card">
              <span>Total Products</span>
              <strong>{products.length}</strong>
              <small>Products in inventory</small>
            </div>

            <div className="stat-card">
              <span>Active Products</span>
              <strong>{activeProducts}</strong>
              <small>Currently active</small>
            </div>

            <div className="stat-card">
              <span>Total Stock</span>
              <strong>{totalStock}</strong>
              <small>Units available</small>
            </div>

            <div className="stat-card">
              <span>Categories</span>
              <strong>{categories.length}</strong>
              <small>Product categories</small>
            </div>
          </section>
        )}

        {activePage === "products" && (
          <section className="inventory" id="inventory">
            <div className="section-heading">
              <div>
                <h2>Product Inventory</h2>
                <p>Manage your hardware products and stock.</p>
              </div>
            </div>

            <div className="toolbar">
              <input
                type="search"
                placeholder="Search product name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button className="secondary-button" onClick={loadData}>
                Refresh
              </button>
            </div>

            {error && <div className="error-message">{error}</div>}

            {loading ? (
              <p className="empty-state">Loading products...</p>
            ) : filteredProducts.length === 0 ? (
              <div className="empty-state">
                <h3>No products found</h3>
                <p>Add your first product or try another search.</p>
                <button className="primary-button" onClick={openAddForm}>
                  + Add First Product
                </button>
              </div>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Product Name</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((product) => (
                      <tr key={product.product_id}>
                        <td>#{product.product_id}</td>
                        <td>{product.product_name}</td>
                        <td>
                          {categories.find(
                            (category) =>
                              Number(category.category_id) === Number(product.category_id)
                          )?.category_name || "Unknown"}
                        </td>
                        <td>₱{Number(product.unit_price).toFixed(2)}</td>
                        <td>{product.stock_quantity}</td>
                        <td>
                          <span className={`status ${product.product_status.toLowerCase()}`}>
                            {product.product_status}
                          </span>
                        </td>
                        <td className="actions">
                          <button onClick={() => setSelectedProduct(product)}>
                            View
                          </button>
                          <button onClick={() => openEditForm(product)}>
                            Edit
                          </button>
                          <button
                            className="delete-button"
                            onClick={() => handleDelete(product.product_id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
        {showForm && (
          <div className="modal-backdrop">
            <div className="modal">
              <div className="modal-heading">
                <h2>{editingId ? "Edit Product" : "Add Product"}</h2>
                <button onClick={() => setShowForm(false)}>×</button>
              </div>

              <form onSubmit={handleSubmit}>
                <label>Product Name *</label>
                <input
                  name="product_name"
                  value={form.product_name}
                  onChange={handleChange}
                  required
                />

                <label>Category *</label>
                <select
                  name="category_id"
                  value={form.category_id}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map((category) => (
                    <option
                      key={category.category_id}
                      value={category.category_id}
                    >
                      {category.category_name}
                    </option>
                  ))}
                </select>

                <label>Description</label>
                <textarea
                  name="product_description"
                  value={form.product_description}
                  onChange={handleChange}
                />

                <div className="form-row">
                  <div>
                    <label>Unit Price (₱) *</label>
                    <input
                      type="number"
                      name="unit_price"
                      min="0"
                      step="0.01"
                      value={form.unit_price}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <label>Stock Quantity *</label>
                    <input
                      type="number"
                      name="stock_quantity"
                      min="0"
                      step="1"
                      value={form.stock_quantity}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <label>Product Image URL</label>
                <input
                  name="product_image"
                  value={form.product_image}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                />

                <label>Status</label>
                <select
                  name="product_status"
                  value={form.product_status}
                  onChange={handleChange}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                  <option>Discontinued</option>
                </select>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>
                  <button className="primary-button" type="submit">
                    {editingId ? "Save Changes" : "Add Product"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {selectedProduct && (
          <div className="modal-backdrop">
            <div className="modal">
              <div className="modal-heading">
                <h2>Product Details</h2>
                <button onClick={() => setSelectedProduct(null)}>×</button>
              </div>

              <h3>{selectedProduct.product_name}</h3>
              <p>
                {selectedProduct.product_description || "No description provided."}
              </p>
              <p>
                <strong>Price:</strong> ₱{Number(selectedProduct.unit_price).toFixed(2)}
              </p>
              <p>
                <strong>Stock:</strong> {selectedProduct.stock_quantity}
              </p>
              <p>
                <strong>Status:</strong> {selectedProduct.product_status}
              </p>

              <div className="modal-actions">
                <button
                  className="secondary-button"
                  onClick={() => setSelectedProduct(null)}
                >
                  Close
                </button>
                <button
                  className="primary-button"
                  onClick={() => openEditForm(selectedProduct)}
                >
                  Edit Product
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

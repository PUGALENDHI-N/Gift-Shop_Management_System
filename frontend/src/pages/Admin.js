import { useState, useEffect } from "react";
import axios from "axios";

function Admin() {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    description: "",
    imageUrl: "",
  });

  const [products, setProducts] = useState([]); // store all products
  const [orders, setOrders] = useState([]);     // store all orders

  // Handle input changes for adding a product
  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  // Add new product
  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:7000/api/products/add", product);
      alert("Product added successfully!");
      setProduct({ name: "", price: "", description: "", imageUrl: "" });
      fetchProducts(); // refresh product list
    } catch (err) {
      console.error(err);
      alert("Failed to add product");
    }
  };

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:7000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Delete a product
  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await axios.delete(`http://localhost:7000/api/products/${id}`);
      alert("Product deleted successfully!");
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Failed to delete product");
    }
  };

  // Fetch all orders
  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:7000/api/orders");
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Load products and orders on component mount
  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>Admin Dashboard</h2>

      {/* ===== Add Product ===== */}
      <div
        style={{
          border: "1px solid #ccc",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "30px",
          maxWidth: "400px",
        }}
      >
        <h3>Add Product</h3>
        <form onSubmit={handleAddProduct}>
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={product.name}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px", margin: "5px 0" }}
            required
          />
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={product.price}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px", margin: "5px 0" }}
            required
          />
          <input
            type="text"
            name="description"
            placeholder="Description"
            value={product.description}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px", margin: "5px 0" }}
            required
          />
          <input
            type="text"
            name="imageUrl"
            placeholder="Image URL (optional)"
            value={product.imageUrl}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px", margin: "5px 0" }}
          />
          <button
            type="submit"
            style={{
              marginTop: "10px",
              padding: "8px 12px",
              borderRadius: "8px",
              background: "#6b73ff",
              color: "#fff",
              border: "none",
              cursor: "pointer",
            }}
          >
            Add Product
          </button>
        </form>
      </div>

      {/* ===== View Products ===== */}
      <div style={{ marginBottom: "30px" }}>
        <h3>Products</h3>
        {products.length === 0 && <p>No products yet.</p>}
        {products.map((p) => (
          <div
            key={p._id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "15px",
              marginBottom: "15px",
            }}
          >
            <h4>{p.name}</h4>
            <p>Price: ₹{p.price}</p>
            <p>{p.description}</p>
            {p.imageUrl && (
              <img
                src={p.imageUrl}
                alt={p.name}
                style={{ width: "100px", borderRadius: "5px" }}
              />
            )}
            <button
              onClick={() => deleteProduct(p._id)}
              style={{
                marginTop: "10px",
                padding: "6px 10px",
                borderRadius: "6px",
                background: "#dc3545",
                color: "#fff",
                border: "none",
                cursor: "pointer",
              }}
            >
              Delete Product
            </button>
          </div>
        ))}
      </div>

      {/* ===== Orders ===== */}
      <div>
        <h3>Orders</h3>
        {orders.length === 0 && <p>No orders yet.</p>}

        {orders.map((order) => (
          <div
            key={order._id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "15px",
              marginBottom: "20px",
            }}
          >
            <p><strong>Name:</strong> {order.userName}</p>
            <p><strong>Phone:</strong> {order.phone}</p>
            <p><strong>Address:</strong> {order.address}</p>
            <p><strong>Payment Method:</strong> {order.paymentMethod}</p>
            <p><strong>Total:</strong> ₹{order.total?.toFixed(2)}</p>
            <p><strong>Ordered At:</strong> {new Date(order.createdAt).toLocaleString()}</p>

            {/* Show ordered products */}
            {order.products && order.products.length > 0 && (
              <div>
                <strong>Products Ordered:</strong>
                <ul>
                  {order.products.map((prod, idx) => (
                    <li key={idx}>
                      {prod.name} - ₹{prod.price} x {prod.quantity}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;

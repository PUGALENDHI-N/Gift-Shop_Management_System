import { useState, useEffect } from "react";
import axios from "axios";

function Shop() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [checkout, setCheckout] = useState(false);
  const [orderDetails, setOrderDetails] = useState({
    name: "",
    phone: "",
    address: "",
    paymentMethod: "Cash on Delivery",
  });

  // Fetch products from backend
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:7000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Add to cart
  const addToCart = (product) => setCart([...cart, product]);

  // Remove from cart
  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  // Handle form change
  const handleChange = (e) =>
    setOrderDetails({ ...orderDetails, [e.target.name]: e.target.value });

  // Calculate total
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  // Checkout
  const handleCheckout = async () => {
  if (!orderDetails.name || !orderDetails.phone || !orderDetails.address) {
    alert("Please fill all details!");
    return;
  }

  try {
    await axios.post("http://localhost:7000/api/orders/create", {
      userName: orderDetails.name,
      phone: orderDetails.phone,
      address: orderDetails.address,
      paymentMethod: orderDetails.paymentMethod,
      products: cart.map((item) => ({
        productId: item._id,
        name: item.name,
        price: item.price,
        quantity: 1, // later you can allow quantity selection
      })),
      total: totalPrice,
    });

    alert(`Order placed successfully! Total: ₹${totalPrice.toFixed(2)}`);

    // Reset cart & order details
    setCart([]);
    setOrderDetails({ name: "", phone: "", address: "", paymentMethod: "Cash on Delivery" });
    setCheckout(false);
  } catch (err) {
    console.error(err);
    alert("Failed to place order");
  }
};


  return (
    <div style={{ padding: "30px" }}>
      <h2>Shop</h2>

      {/* Cart Info */}
      <div style={{ marginBottom: "20px", fontWeight: "bold" }}>
        Cart: {cart.length} item(s) | Total: ₹{totalPrice.toFixed(2)}
        {cart.length > 0 && !checkout && (
          <button
            onClick={() => setCheckout(true)}
            style={{
              marginLeft: "20px",
              padding: "5px 12px",
              borderRadius: "5px",
              background: "#28a745",
              color: "#fff",
              border: "none",
              cursor: "pointer",
            }}
          >
            Check Out
          </button>
        )}
      </div>

      {/* Checkout Form */}
      {checkout && (
        <div
          style={{
            marginBottom: "30px",
            padding: "15px",
            border: "1px solid #ccc",
            borderRadius: "10px",
            maxWidth: "400px",
          }}
        >
          <h3>Order Details</h3>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={orderDetails.name}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px", margin: "5px 0" }}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={orderDetails.phone}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px", margin: "5px 0" }}
            required
          />
          <textarea
            name="address"
            placeholder="Delivery Address"
            value={orderDetails.address}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px", margin: "5px 0" }}
            rows="3"
            required
          />
          <p>
            Payment Method: <strong>{orderDetails.paymentMethod}</strong>
          </p>
          <button
            onClick={handleCheckout}
            style={{
              padding: "8px 12px",
              borderRadius: "8px",
              background: "#6b73ff",
              color: "#fff",
              border: "none",
              cursor: "pointer",
              marginTop: "10px",
            }}
          >
            Place Order
          </button>
        </div>
      )}

      {/* Cart Items */}
      {cart.length > 0 && !checkout && (
        <div style={{ marginBottom: "30px" }}>
          <h3>Cart Items</h3>
          <ul>
            {cart.map((item, index) => (
              <li key={index}>
                {item.name} - ₹{item.price.toFixed(2)}
                <button
                  onClick={() => removeFromCart(index)}
                  style={{
                    marginLeft: "10px",
                    padding: "2px 6px",
                    borderRadius: "5px",
                    background: "#dc3545",
                    color: "#fff",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Products Grid */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {products.map((p) => (
          <div
            key={p._id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "10px",
              width: "200px",
              textAlign: "center",
            }}
          >
            <h3>{p.name}</h3>
            <p>₹{p.price.toFixed(2)}</p>
            <p>{p.description}</p>
            {p.imageUrl && (
              <img
                src={p.imageUrl}
                alt={p.name}
                style={{ width: "100%", borderRadius: "8px" }}
              />
            )}
            <button
              onClick={() => addToCart(p)}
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
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shop;

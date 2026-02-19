import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    payment: "COD",
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const handleInput = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Basic Validation
    if (!formData.name || !formData.address || !formData.city) {
      alert("Please fill in all required fields 📝");
      setIsProcessing(false);
      return;
    }

    // Simulate Network Delay for realism
    setTimeout(() => {
      const newOrder = {
        id: `ORD-${Date.now()}`,
        ...formData,
        total: totalPrice,
        items: cart,
        date: new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        status: "Confirmed",
      };

      // Store Order in LocalStorage
      const oldOrders = JSON.parse(localStorage.getItem("Smartcart_orders")) || [];
      localStorage.setItem("Smartcart_orders", JSON.stringify([newOrder, ...oldOrders]));

      clearCart();
      setIsProcessing(false);
      navigate("/orders");
    }, 1500);
  };

  if (cart.length === 0) {
    return (
      <div style={styles.emptyState}>
        <h2>Your cart is empty 🛍️</h2>
        <button style={styles.backBtn} onClick={() => navigate("/products")}>
          Return to Shop
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.pageTitle}>Secure Checkout 🔒</h2>

      <div style={styles.layout}>
        {/* Left Side: Shipping Form */}
        <form onSubmit={handlePlaceOrder} style={styles.formSection}>
          <h3 style={styles.sectionHeading}>Shipping Information</h3>
          <div style={styles.inputGrid}>
            <input
              name="name"
              placeholder="Full Name"
              style={styles.input}
              onChange={handleInput}
              required
            />
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              style={styles.input}
              onChange={handleInput}
              required
            />
            <input
              name="address"
              placeholder="Street Address"
              style={{ ...styles.input, gridColumn: "span 2" }}
              onChange={handleInput}
              required
            />
            <input
              name="city"
              placeholder="City"
              style={styles.input}
              onChange={handleInput}
              required
            />
            <input
              name="zip"
              placeholder="ZIP / Postal Code"
              style={styles.input}
              onChange={handleInput}
              required
            />
          </div>

          <h3 style={styles.sectionHeading}>Payment Method</h3>
          <div style={styles.paymentOptions}>
            {["COD", "UPI", "CARD"].map((method) => (
              <label key={method} style={{
                ...styles.paymentLabel,
                borderColor: formData.payment === method ? "#3182ce" : "#e2e8f0",
                backgroundColor: formData.payment === method ? "#ebf8ff" : "#fff"
              }}>
                <input
                  type="radio"
                  name="payment"
                  value={method}
                  checked={formData.payment === method}
                  onChange={handleInput}
                  style={{ marginRight: "10px" }}
                />
                {method === "COD" ? "Cash on Delivery" : method}
              </label>
            ))}
          </div>

          <button type="submit" disabled={isProcessing} style={styles.placeOrderBtn}>
            {isProcessing ? "Processing Order..." : `Pay ₹${totalPrice.toLocaleString()}`}
          </button>
        </form>

        {/* Right Side: Order Summary Card */}
        <div style={styles.summarySidebar}>
          <div style={styles.summaryCard}>
            <h3 style={styles.summaryTitle}>Your Items</h3>
            <div style={styles.itemList}>
              {cart.map((item) => (
                <div key={item.id} style={styles.itemRow}>
                  <img src={item.image} alt={item.name} style={styles.itemThumb} />
                  <div style={{ flex: 1 }}>
                    <p style={styles.itemName}>{item.name}</p>
                    <p style={styles.itemQty}>Qty: {item.qty}</p>
                  </div>
                  <p style={styles.itemPrice}>₹{(item.price * item.qty).toLocaleString()}</p>
                </div>
              ))}
            </div>
            <hr style={styles.hr} />
            <div style={styles.totalRow}>
              <span>Grand Total</span>
              <span>₹{totalPrice.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: "1100px", margin: "40px auto", padding: "0 20px", fontFamily: "'Inter', sans-serif" },
  pageTitle: { marginBottom: "30px", color: "#1a202c" },
  layout: { display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "40px" },
  formSection: { backgroundColor: "#fff", padding: "30px", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" },
  sectionHeading: { fontSize: "18px", marginBottom: "20px", color: "#2d3748", borderBottom: "1px solid #edf2f7", paddingBottom: "10px" },
  inputGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "30px" },
  input: { padding: "12px", borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "14px", outline: "none" },
  paymentOptions: { display: "flex", flexDirection: "column", gap: "10px", marginBottom: "30px" },
  paymentLabel: { padding: "15px", border: "2px solid", borderRadius: "10px", cursor: "pointer", fontSize: "14px", transition: "0.2s" },
  placeOrderBtn: { width: "100%", padding: "16px", backgroundColor: "#2d3748", color: "white", border: "none", borderRadius: "8px", fontWeight: "bold", fontSize: "16px", cursor: "pointer" },
  
  // Sidebar Summary
  summarySidebar: { position: "sticky", top: "100px", height: "fit-content" },
  summaryCard: { backgroundColor: "#f8fafc", padding: "25px", borderRadius: "12px", border: "1px solid #e2e8f0" },
  summaryTitle: { fontSize: "18px", marginTop: 0, marginBottom: "20px" },
  itemList: { display: "flex", flexDirection: "column", gap: "15px" },
  itemRow: { display: "flex", gap: "12px", alignItems: "center" },
  itemThumb: { width: "50px", height: "50px", borderRadius: "6px", objectFit: "cover" },
  itemName: { margin: 0, fontSize: "14px", fontWeight: "500" },
  itemQty: { margin: 0, fontSize: "12px", color: "#718096" },
  itemPrice: { margin: 0, fontSize: "14px", fontWeight: "bold" },
  hr: { margin: "20px 0", border: "none", borderTop: "1px solid #e2e8f0" },
  totalRow: { display: "flex", justifyContent: "space-between", fontSize: "18px", fontWeight: "bold", color: "#2d3748" },
  
  // Empty State
  emptyState: { textAlign: "center", padding: "100px" },
  backBtn: { padding: "10px 20px", backgroundColor: "#3182ce", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }
};
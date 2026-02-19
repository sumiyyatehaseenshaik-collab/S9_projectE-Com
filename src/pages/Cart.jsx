import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, updateQty, totalPrice, totalItems } = useCart();

  if (cart.length === 0) {
    return (
      <div style={styles.emptyContainer}>
        <span style={{ fontSize: "64px" }}>🛒</span>
        <h2 style={{ color: "#2d3748" }}>Your Cart is Empty</h2>
        <p style={{ color: "#718096", marginBottom: "20px" }}>
          Looks like you haven't added anything to your cart yet.
        </p>
        <Link to="/products">
          <button style={styles.shopNowBtn}>Start Shopping</button>
        </Link>
      </div>
    );
  }

  return (
    <div style={styles.pageWrapper}>
      <h2 style={styles.pageTitle}>Shopping Cart ({totalItems} items)</h2>

      <div style={styles.cartContent}>
        {/* Left Side: Product List */}
        <div style={styles.itemsSection}>
          {cart.map((item) => (
            <div key={item.id} style={styles.cartCard}>
              <img src={item.image} alt={item.name} style={styles.itemImage} />
              
              <div style={styles.itemDetails}>
                <h3 style={styles.itemName}>{item.name}</h3>
                <p style={styles.itemCategory}>{item.category}</p>
                <p style={styles.itemPrice}>₹ {item.price.toLocaleString()}</p>
                
                <div style={styles.controls}>
                  <div style={styles.qtyBox}>
                    <button style={styles.qtyBtn} onClick={() => updateQty(item.id, -1)}>-</button>
                    <span style={styles.qtyValue}>{item.qty}</span>
                    <button style={styles.qtyBtn} onClick={() => updateQty(item.id, 1)}>+</button>
                  </div>
                  <button 
                    style={styles.removeBtn} 
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>

              <div style={styles.subtotal}>
                <p style={{ fontWeight: "bold", color: "#2d3748" }}>
                  ₹ {(item.price * item.qty).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: Order Summary */}
        <div style={styles.summarySection}>
          <div style={styles.summaryCard}>
            <h3 style={styles.summaryTitle}>Order Summary</h3>
            <div style={styles.summaryRow}>
              <span>Subtotal</span>
              <span>₹ {totalPrice.toLocaleString()}</span>
            </div>
            <div style={styles.summaryRow}>
              <span>Shipping</span>
              <span style={{ color: "#38a169" }}>FREE</span>
            </div>
            <hr style={styles.divider} />
            <div style={styles.totalRow}>
              <span>Total</span>
              <span>₹ {totalPrice.toLocaleString()}</span>
            </div>
            <Link to="/checkout" style={{ textDecoration: "none" }}>
              <button style={styles.checkoutBtn}>Proceed to Checkout</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  pageWrapper: { padding: "40px 5%", maxWidth: "1200px", margin: "0 auto", fontFamily: "'Inter', sans-serif" },
  pageTitle: { fontSize: "28px", color: "#1a202c", marginBottom: "30px" },
  cartContent: { display: "grid", gridTemplateColumns: "1fr 350px", gap: "30px" },
  
  // Cart Items
  itemsSection: { display: "flex", flexDirection: "column", gap: "15px" },
  cartCard: { 
    display: "flex", gap: "20px", padding: "20px", backgroundColor: "#fff", 
    borderRadius: "12px", border: "1px solid #edf2f7", alignItems: "center" 
  },
  itemImage: { width: "100px", height: "100px", objectFit: "cover", borderRadius: "8px" },
  itemDetails: { flex: 1 },
  itemName: { margin: "0 0 5px", fontSize: "18px", color: "#2d3748" },
  itemCategory: { fontSize: "12px", color: "#a0aec0", margin: "0 0 10px", textTransform: "uppercase" },
  itemPrice: { fontSize: "16px", fontWeight: "600", color: "#3182ce" },
  
  // Controls
  controls: { display: "flex", gap: "20px", alignItems: "center", marginTop: "10px" },
  qtyBox: { display: "flex", alignItems: "center", border: "1px solid #e2e8f0", borderRadius: "6px" },
  qtyBtn: { padding: "5px 12px", border: "none", background: "none", cursor: "pointer", fontSize: "16px" },
  qtyValue: { padding: "0 10px", fontWeight: "bold", borderLeft: "1px solid #e2e8f0", borderRight: "1px solid #e2e8f0" },
  removeBtn: { border: "none", background: "none", color: "#e53e3e", cursor: "pointer", fontSize: "14px" },

  // Summary Side
  summarySection: { position: "sticky", top: "100px", height: "fit-content" },
  summaryCard: { backgroundColor: "#fff", padding: "25px", borderRadius: "12px", border: "1px solid #edf2f7" },
  summaryTitle: { marginTop: 0, marginBottom: "20px", fontSize: "20px" },
  summaryRow: { display: "flex", justifyContent: "space-between", marginBottom: "12px", color: "#718096" },
  totalRow: { display: "flex", justifyContent: "space-between", fontWeight: "bold", fontSize: "20px", color: "#2d3748", margin: "15px 0" },
  divider: { border: "none", borderTop: "1px solid #edf2f7", margin: "15px 0" },
  checkoutBtn: { width: "100%", padding: "15px", backgroundColor: "#2d3748", color: "white", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" },
  
  // Empty State
  emptyContainer: { textAlign: "center", padding: "100px 20px" },
  shopNowBtn: { padding: "12px 30px", backgroundColor: "#3182ce", color: "white", border: "none", borderRadius: "8px", cursor: "pointer" }
};
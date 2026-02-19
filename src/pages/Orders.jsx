import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("Smartcart_orders")) || [];
    setOrders(savedOrders);
  }, []);

  if (orders.length === 0) {
    return (
      <div style={styles.emptyContainer}>
        <div style={{ fontSize: "60px" }}>📦</div>
        <h2 style={{ color: "#2d3748" }}>No Orders Found</h2>
        <p style={{ color: "#718096", marginBottom: "20px" }}>
          You haven't placed any orders yet. Start shopping to see them here!
        </p>
        <Link to="/products">
          <button style={styles.shopNowBtn}>Browse Products</button>
        </Link>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.pageTitle}>My Order History</h2>
      
      <div style={styles.orderList}>
        {orders.map((order) => (
          <div key={order.id} style={styles.orderCard}>
            {/* Order Header */}
            <div style={styles.cardHeader}>
              <div style={styles.headerInfo}>
                <span style={styles.label}>ORDER PLACED</span>
                <span style={styles.value}>{order.date}</span>
              </div>
              <div style={styles.headerInfo}>
                <span style={styles.label}>TOTAL</span>
                <span style={styles.value}>₹ {order.total.toLocaleString()}</span>
              </div>
              <div style={styles.headerInfo}>
                <span style={styles.label}>SHIP TO</span>
                <span style={styles.value} title={order.address}>{order.name}</span>
              </div>
              <div style={styles.orderIdSection}>
                <span style={styles.label}>ORDER # {order.id}</span>
                <div style={styles.links}>
                  <button style={styles.textBtn}>View Details</button>
                  <span style={{ color: "#cbd5e0" }}> | </span>
                  <button style={styles.textBtn}>Invoice</button>
                </div>
              </div>
            </div>

            {/* Order Body */}
            <div style={styles.cardBody}>
              <div style={styles.statusSection}>
                <h4 style={styles.statusText}>
                  Status: <span style={styles.statusBadge}>{order.status}</span>
                </h4>
              </div>

              {order.items.map((item) => (
                <div key={item.id} style={styles.itemRow}>
                  <img src={item.image} alt={item.name} style={styles.itemImage} />
                  <div style={styles.itemDetails}>
                    <p style={styles.itemName}>{item.name}</p>
                    <p style={styles.itemMeta}>Quantity: {item.qty} • Price: ₹ {item.price}</p>
                    <Link to={`/products/${item.id}`}>
                      <button style={styles.reorderBtn}>Buy it again</button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: "900px", margin: "40px auto", padding: "0 20px", fontFamily: "'Inter', sans-serif" },
  pageTitle: { fontSize: "26px", color: "#1a202c", marginBottom: "25px" },
  orderList: { display: "flex", flexDirection: "column", gap: "25px" },
  
  orderCard: { 
    border: "1px solid #e2e8f0", borderRadius: "10px", overflow: "hidden", backgroundColor: "#fff" 
  },
  
  // Card Top Bar
  cardHeader: { 
    display: "flex", flexWrap: "wrap", gap: "30px", padding: "15px 20px", 
    backgroundColor: "#f7fafc", borderBottom: "1px solid #e2e8f0" 
  },
  headerInfo: { display: "flex", flexDirection: "column", gap: "4px" },
  label: { fontSize: "11px", color: "#718096", fontWeight: "600" },
  value: { fontSize: "13px", color: "#4a5568" },
  orderIdSection: { marginLeft: "auto", textAlign: "right" },
  textBtn: { background: "none", border: "none", color: "#3182ce", fontSize: "13px", cursor: "pointer", padding: 0 },

  // Card Main Content
  cardBody: { padding: "20px" },
  statusSection: { marginBottom: "15px" },
  statusText: { margin: 0, fontSize: "16px", color: "#2d3748" },
  statusBadge: { 
    backgroundColor: "#c6f6d5", color: "#22543d", padding: "4px 12px", 
    borderRadius: "20px", fontSize: "12px", marginLeft: "10px" 
  },
  
  // Item Row
  itemRow: { display: "flex", gap: "20px", padding: "15px 0", borderBottom: "1px solid #edf2f7" },
  itemImage: { width: "80px", height: "80px", objectFit: "cover", borderRadius: "6px" },
  itemDetails: { flex: 1 },
  itemName: { margin: "0 0 5px", fontSize: "15px", fontWeight: "600", color: "#2d3748" },
  itemMeta: { margin: "0 0 10px", fontSize: "13px", color: "#718096" },
  reorderBtn: { 
    backgroundColor: "#f6ad55", border: "none", padding: "6px 15px", 
    borderRadius: "6px", fontSize: "12px", fontWeight: "600", cursor: "pointer" 
  },

  // Empty State
  emptyContainer: { textAlign: "center", padding: "100px 20px" },
  shopNowBtn: { 
    padding: "12px 30px", backgroundColor: "#2d3748", color: "white", 
    border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" 
  }
};
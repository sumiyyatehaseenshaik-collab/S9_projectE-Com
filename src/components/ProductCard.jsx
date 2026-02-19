import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div style={styles.card}>
      {/* Product Image Wrapper */}
      <div style={styles.imageContainer}>
        <img
          src={product.image}
          alt={product.name}
          style={styles.image}
        />
        {product.category && (
          <span style={styles.badge}>{product.category}</span>
        )}
      </div>

      {/* Product Info */}
      <div style={styles.info}>
        <h3 style={styles.name}>{product.name}</h3>
        <p style={styles.price}>₹ {product.price.toLocaleString()}</p>
        
        <div style={styles.buttonGroup}>
          <Link 
            to={`/products/${product.id}`} 
            style={styles.detailsLink}
          >
            Details
          </Link>
          
          <button 
            style={styles.addBtn}
            onClick={() => addToCart(product)}
          >
            Add 🛒
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "#fff",
    border: "1px solid #edf2f7",
    borderRadius: "12px",
    width: "240px",
    overflow: "hidden",
    transition: "transform 0.2s, box-shadow 0.2s",
    cursor: "pointer",
    // Added a slight shadow for depth
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
  },
  imageContainer: {
    position: "relative",
    width: "100%",
    height: "180px",
    backgroundColor: "#f7fafc",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  badge: {
    position: "absolute",
    top: "10px",
    left: "10px",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    padding: "4px 8px",
    borderRadius: "4px",
    fontSize: "10px",
    fontWeight: "bold",
    textTransform: "uppercase",
    color: "#4a5568",
  },
  info: {
    padding: "15px",
  },
  name: {
    margin: "0 0 8px",
    fontSize: "16px",
    fontWeight: "600",
    color: "#2d3748",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  price: {
    margin: "0 0 15px",
    fontSize: "18px",
    fontWeight: "bold",
    color: "#3182ce",
  },
  buttonGroup: {
    display: "flex",
    gap: "10px",
  },
  detailsLink: {
    flex: 1,
    textAlign: "center",
    textDecoration: "none",
    fontSize: "13px",
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #e2e8e0",
    color: "#4a5568",
    fontWeight: "500",
    transition: "background 0.2s",
  },
  addBtn: {
    flex: 1,
    backgroundColor: "#2d3748",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background 0.2s",
  },
};
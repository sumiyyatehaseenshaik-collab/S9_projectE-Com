import { useParams, Link, useNavigate } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.id === Number(id));

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000); // Reset button text after 2s
  };

  if (!product) {
    return (
      <div style={styles.notFound}>
        <h2>Oops! Product not found ❌</h2>
        <button style={styles.backBtn} onClick={() => navigate("/products")}>
          Back to Shop
        </button>
      </div>
    );
  }

  return (
    <div style={styles.pageWrapper}>
      {/* Breadcrumbs */}
      <nav style={styles.breadcrumb}>
        <Link to="/">Home</Link> / <Link to="/products">Products</Link> / {product.name}
      </nav>

      <div style={styles.container}>
        {/* Left Side: Product Image */}
        <div style={styles.imageSection}>
          <img src={product.image} alt={product.name} style={styles.mainImage} />
        </div>

        {/* Right Side: Product Info */}
        <div style={styles.infoSection}>
          <span style={styles.categoryTag}>{product.category}</span>
          <h1 style={styles.title}>{product.name}</h1>
          
          <div style={styles.priceContainer}>
            <h2 style={styles.price}>₹ {product.price.toLocaleString()}</h2>
            <span style={styles.taxInfo}>Inclusive of all taxes</span>
          </div>

          <p style={styles.description}>{product.description}</p>

          <div style={styles.actions}>
            <button 
              style={{ ...styles.addBtn, backgroundColor: added ? "#38a169" : "#2d3748" }} 
              onClick={handleAddToCart}
            >
              {added ? "Added to Cart! ✅" : "Add to Cart 🛒"}
            </button>
            
            <Link to="/cart">
              <button style={styles.buyNowBtn}>Go to Cart</button>
            </Link>
          </div>

          {/* Trust Badges */}
          <div style={styles.trustBadges}>
            <div style={styles.badge}><span style={styles.badgeIcon}>🚚</span> Free Delivery</div>
            <div style={styles.badge}><span style={styles.badgeIcon}>🔄</span> 7-Day Returns</div>
            <div style={styles.badge}><span style={styles.badgeIcon}>🛡️</span> 1 Year Warranty</div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  pageWrapper: { maxWidth: "1200px", margin: "0 auto", padding: "40px 20px", fontFamily: "'Inter', sans-serif" },
  breadcrumb: { marginBottom: "20px", fontSize: "14px", color: "#a0aec0" },
  container: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "50px" },
  
  // Image Styles
  imageSection: { display: "flex", justifyContent: "center", alignItems: "flex-start" },
  mainImage: { width: "100%", height: "auto", borderRadius: "16px", boxShadow: "0 4px 20px rgba(0,0,0,0.08)", objectFit: "cover" },
  
  // Content Styles
  infoSection: { display: "flex", flexDirection: "column", gap: "10px" },
  categoryTag: { color: "#3182ce", fontSize: "14px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1px" },
  title: { fontSize: "32px", margin: "0", color: "#1a202c" },
  priceContainer: { margin: "15px 0" },
  price: { fontSize: "28px", margin: "0", color: "#2d3748" },
  taxInfo: { fontSize: "12px", color: "#718096" },
  description: { fontSize: "16px", lineHeight: "1.6", color: "#4a5568", margin: "20px 0" },
  
  // Buttons
  actions: { display: "flex", gap: "15px", marginTop: "20px" },
  addBtn: { flex: 1, padding: "15px", color: "white", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer", transition: "0.3s" },
  buyNowBtn: { flex: 1, padding: "15px", backgroundColor: "white", color: "#2d3748", border: "2px solid #2d3748", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" },

  // Badges
  trustBadges: { marginTop: "40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", padding: "20px", backgroundColor: "#f7fafc", borderRadius: "12px" },
  badge: { display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", color: "#4a5568" },
  badgeIcon: { fontSize: "20px" },

  notFound: { textAlign: "center", padding: "100px" },
  backBtn: { padding: "10px 20px", backgroundColor: "#3182ce", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }
};
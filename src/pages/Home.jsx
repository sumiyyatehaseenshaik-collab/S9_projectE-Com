import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={styles.container}>
      {/* 1. HERO SECTION */}
      <section style={styles.hero}>
        <div style={styles.heroOverlay}>
          <h1 style={styles.heroTitle}>Upgrade Your Lifestyle with <span style={{color: '#f6ad55'}}>SmartCart</span></h1>
          <p style={styles.heroSubtitle}>
            Discover the latest in Electronics, Fashion, and Home essentials. 
            Quality products, unbeatable prices.
          </p>
          <Link to="/products">
            <button style={styles.ctaBtn}>Shop All Products →</button>
          </Link>
        </div>
      </section>

      {/* 2. TRUST BADGES */}
      <section style={styles.trustBar}>
        <div style={styles.trustItem}><span>🚚</span> <b>Free Shipping</b> Over ₹999</div>
        <div style={styles.trustItem}><span>🛡️</span> <b>Secure Payments</b> SSL Encrypted</div>
        <div style={styles.trustItem}><span>🔄</span> <b>7-Day Returns</b> No questions asked</div>
      </section>

      {/* 3. CATEGORY PREVIEWS */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Shop by Category</h2>
        <div style={styles.categoryGrid}>
          <CategoryCard 
            title="Electronics" 
            img="https://i.pinimg.com/736x/c1/9f/03/c19f0303177504981d31a191d2947051.jpg" 
          />
          <CategoryCard 
            title="Fashion" 
            img="https://i.pinimg.com/1200x/a6/6b/69/a66b69c6483d8f7b2c99e441fc051f58.jpg" 
          />
          <CategoryCard 
            title="Home Decor" 
            img="https://i.pinimg.com/736x/96/fc/f6/96fcf626f6a59ad303f288fa61c92ec2.jpg" 
          />
        </div>
      </section>

      {/* 4. NEWSLETTER / FOOTER TEASER */}
      <section style={styles.newsletter}>
        <h2 style={{margin: 0}}>Join the SmartCart Fam! 🛒</h2>
        <p>Subscribe for exclusive deals and early access to sales.</p>
        <div style={styles.inputGroup}>
          <input type="email" placeholder="Enter your email" style={styles.input} />
          <button style={styles.subscribeBtn}>Join Now</button>
        </div>
      </section>
    </div>
  );
}

// Small helper component for categories
function CategoryCard({ title, img }) {
  return (
    <Link to={`/products`} style={{textDecoration: 'none'}}>
      <div style={{ ...styles.catCard, backgroundImage: `url(${img})` }}>
        <div style={styles.catOverlay}>
          <h3 style={styles.catTitle}>{title}</h3>
        </div>
      </div>
    </Link>
  );
}

const styles = {
  container: { fontFamily: "'Inter', sans-serif", color: "#2d3748" },
  hero: {
    height: "80vh",
    backgroundImage: "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
  },
  heroOverlay: {
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: "40px",
    borderRadius: "15px",
    maxWidth: "800px",
    margin: "0 20px",
  },
  heroTitle: { fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "white", margin: 0, fontWeight: "800" },
  heroSubtitle: { color: "#e2e8f0", fontSize: "1.2rem", margin: "20px 0" },
  ctaBtn: {
    padding: "15px 40px",
    fontSize: "1rem",
    fontWeight: "bold",
    backgroundColor: "#f6ad55",
    color: "#1a202c",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.3s",
  },
  trustBar: {
    display: "flex",
    justifyContent: "space-around",
    flexWrap: "wrap",
    padding: "40px 5%",
    backgroundColor: "#edf2f7",
    gap: "20px",
  },
  trustItem: { fontSize: "0.9rem", display: "flex", alignItems: "center", gap: "10px" },
  section: { padding: "80px 5%", textAlign: "center" },
  sectionTitle: { fontSize: "2rem", marginBottom: "40px" },
  categoryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "25px",
  },
  catCard: {
    height: "350px",
    borderRadius: "15px",
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative",
    overflow: "hidden",
    cursor: "pointer",
    transition: "transform 0.3s",
  },
  catOverlay: {
    position: "absolute",
    bottom: 0, width: "100%",
    background: "linear-gradient(transparent, rgba(0,0,0,0.8))",
    padding: "20px",
    color: "white",
  },
  catTitle: { margin: 0, fontSize: "1.5rem" },
  newsletter: {
    backgroundColor: "#1a202c",
    color: "white",
    padding: "80px 5%",
    textAlign: "center",
  },
  inputGroup: { display: "flex", justifyContent: "center", gap: "10px", marginTop: "20px", flexWrap: "wrap" },
  input: { padding: "12px 20px", borderRadius: "8px", border: "none", width: "300px" },
  subscribeBtn: { padding: "12px 25px", borderRadius: "8px", border: "none", backgroundColor: "#f6ad55", fontWeight: "bold", cursor: "pointer" }
};
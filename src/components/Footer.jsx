import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        
        {/* Brand & Mission */}
        <div style={styles.section}>
          <h2 style={styles.logo}>Smart<span>CART</span></h2>
          <p style={styles.description}>
            Your ultimate destination for quality products and unbeatable deals. 
            Shop the latest trends and get them delivered to your door.
          </p>
          <div style={styles.socialIcons}>
            {/* These can be replaced with actual Icon components like Lucide or FontAwesome */}
            <span>🌐</span> <span>📸</span> <span>🎥</span>
          </div>
        </div>

        {/* Quick Shop Links */}
        <div style={styles.section}>
          <h4 style={styles.heading}>Shop</h4>
          <ul style={styles.list}>
            <li><Link to="/products" style={styles.link}>All Products</Link></li>
            <li><Link to="/" style={styles.link}>New Arrivals</Link></li>
            <li><Link to="/" style={styles.link}>Featured Collections</Link></li>
            <li><Link to="/" style={styles.link}>Discounts</Link></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div style={styles.section}>
          <h4 style={styles.heading}>Support</h4>
          <ul style={styles.list}>
            <li><Link to="/orders" style={styles.link}>Track Order</Link></li>
            <li><Link to="/" style={styles.link}>Shipping Policy</Link></li>
            <li><Link to="/" style={styles.link}>Return & Refund</Link></li>
            <li><Link to="/" style={styles.link}>FAQs</Link></li>
          </ul>
        </div>

        {/* Contact Details */}
        <div style={styles.section}>
          <h4 style={styles.heading}>Contact Us</h4>
          <p style={styles.contactInfo}>📍 456 E-Commerce Lane, Digital City</p>
          <p style={styles.contactInfo}>📧 support@Smartcart.com</p>
          <p style={styles.contactInfo}>📞 +91 98765 43210</p>
        </div>

      </div>

      {/* Bottom Legal Bar */}
      <div style={styles.bottomBar}>
        <div style={styles.bottomContainer}>
          <p style={styles.copyright}>
            © {currentYear} SmartCart Shopping Portal. Built with React & Vite.
          </p>
          <div style={styles.paymentMethods}>
            💳 Visa | 💳 Mastercard | 📱 UPI | 💵 COD
          </div>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#1a202c", // Deep dark blue-gray
    color: "#cbd5e0",
    padding: "60px 20px 0px 20px",
    marginTop: "60px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  container: {
    maxWidth: "1100px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "40px",
    paddingBottom: "40px",
  },
  section: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  logo: {
    fontSize: "24px",
    margin: 0,
    color: "#fff",
    letterSpacing: "1px",
    fontWeight: "bold",
  },
  description: {
    fontSize: "14px",
    lineHeight: "1.6",
    color: "#a0aec0",
  },
  socialIcons: {
    display: "flex",
    gap: "15px",
    fontSize: "18px",
    marginTop: "10px",
    cursor: "pointer",
  },
  heading: {
    fontSize: "18px",
    color: "#fff",
    marginBottom: "10px",
    fontWeight: "600",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  link: {
    color: "#a0aec0",
    textDecoration: "none",
    fontSize: "14px",
    transition: "color 0.2s ease",
  },
  contactInfo: {
    fontSize: "14px",
    margin: "4px 0",
    color: "#a0aec0",
  },
  bottomBar: {
    borderTop: "1px solid #2d3748",
    padding: "20px 0",
    marginTop: "20px",
  },
  bottomContainer: {
    maxWidth: "1100px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
  },
  copyright: {
    margin: 0,
    fontSize: "13px",
    color: "#718096",
  },
  paymentMethods: {
    fontSize: "12px",
    color: "#718096",
  },
};

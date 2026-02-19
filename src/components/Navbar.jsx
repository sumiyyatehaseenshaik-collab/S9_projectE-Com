import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  // Using .qty from your Context instead of .quantity
  const cartCount = cart?.reduce((total, item) => total + item.qty, 0) || 0;

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/products?search=${search}`);
      setSearch("");
    }
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.navContainer}>
        {/* Brand Logo */}
        <Link to="/" style={styles.logoLink}>
          <h2 style={styles.logo}>
            Smart<span style={{ color: "#f6ad55" }}>CART</span>
          </h2>
        </Link>

        {/* Search Bar */}
        <form onSubmit={handleSearch} style={styles.searchForm}>
          <input
            type="text"
            placeholder="Search products, brands and more..."
            style={styles.searchInput}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" style={styles.searchBtn}>
            <span role="img" aria-label="search">🔍</span>
          </button>
        </form>

        {/* Navigation Links */}
        <div style={styles.navLinks}>
          <Link style={styles.link} to="/products">Shop</Link>
          
          <Link style={styles.cartLink} to="/cart">
            <span style={styles.cartIcon}>🛒</span>
            {cartCount > 0 && <span style={styles.badge}>{cartCount}</span>}
            <span style={styles.cartText}>Cart</span>
          </Link>

          {user ? (
            <div style={styles.userSection}>
              <div style={styles.divider}></div>
              <Link style={styles.link} to="/orders">Orders</Link>
              
              {user.role === "admin" && (
                <Link style={styles.adminBtn} to="/admin/dashboard">Admin</Link>
              )}
              
              <div style={styles.profileArea}>
                <span style={styles.userName}>{user.name?.split(' ')[0]}</span>
                <button onClick={logout} style={styles.logoutBtn}>Logout</button>
              </div>
            </div>
          ) : (
            <Link style={styles.loginBtn} to="/login">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    background: "#1a202c",
    color: "white",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    padding: "12px 0",
  },
  navContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
    gap: "20px",
  },
  logoLink: { textDecoration: "none" },
  logo: { margin: 0, color: "#fff", fontWeight: "800", fontSize: "24px", letterSpacing: "-0.5px" },
  searchForm: {
    display: "flex",
    flex: 1,
    maxWidth: "500px",
    backgroundColor: "white",
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: "inset 0 2px 4px rgba(0,0,0,0.06)",
  },
  searchInput: {
    flex: 1,
    padding: "10px 15px",
    border: "none",
    outline: "none",
    fontSize: "14px",
    color: "#2d3748",
  },
  searchBtn: {
    padding: "0 18px",
    background: "#f6ad55",
    border: "none",
    cursor: "pointer",
    transition: "0.2s",
  },
  navLinks: { display: "flex", gap: "25px", alignItems: "center" },
  link: { color: "#cbd5e0", textDecoration: "none", fontSize: "15px", fontWeight: "600", transition: "0.2s" },
  cartLink: { 
    position: "relative", 
    textDecoration: "none", 
    color: "white", 
    display: "flex", 
    alignItems: "center", 
    gap: "8px" 
  },
  cartIcon: { fontSize: "22px" },
  cartText: { fontSize: "14px", fontWeight: "600" },
  badge: {
    position: "absolute",
    top: "-10px",
    left: "12px",
    background: "#e53e3e",
    color: "white",
    fontSize: "10px",
    minWidth: "18px",
    height: "18px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    fontWeight: "bold",
    border: "2px solid #1a202c",
  },
  userSection: { display: "flex", gap: "20px", alignItems: "center" },
  divider: { width: "1px", height: "20px", background: "#4a5568" },
  profileArea: { display: "flex", flexDirection: "column", alignItems: "flex-start" },
  userName: { fontSize: "12px", color: "#a0aec0", fontWeight: "bold", textTransform: "uppercase" },
  loginBtn: {
    background: "#3182ce",
    color: "white",
    padding: "8px 20px",
    borderRadius: "6px",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "bold",
    transition: "0.2s",
  },
  adminBtn: {
    color: "#f6ad55",
    textDecoration: "none",
    fontSize: "12px",
    fontWeight: "bold",
    border: "1px solid #f6ad55",
    padding: "2px 8px",
    borderRadius: "4px",
    textTransform: "uppercase",
  },
  logoutBtn: {
    background: "transparent",
    color: "#feb2b2",
    border: "none",
    cursor: "pointer",
    fontSize: "13px",
    padding: 0,
    marginTop: "-2px",
  },
};
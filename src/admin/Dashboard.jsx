import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth();

  // Mock data for the "Stats" - In the future, these will come from your backend/data folder
  const stats = [
    { label: "Total Products", value: "24", icon: "📦", color: "#3182ce" },
    { label: "Total Orders", value: "156", icon: "🛒", color: "#38a169" },
    { label: "Total Users", value: "1,204", icon: "👥", color: "#805ad5" },
    { label: "Revenue", value: "$4,250", icon: "💰", color: "#e53e3e" },
  ];

  return (
    <div style={styles.container}>
      {/* Header Section */}
      <header style={styles.header}>
        <div>
          <h2 style={styles.title}>Admin Dashboard 📊</h2>
          <p style={styles.subtitle}>Welcome back, <b>{user?.name || "Admin"}</b></p>
        </div>
        <button style={styles.logoutBtn} onClick={() => logout()}>
          Logout 🚪
        </button>
      </header>

      {/* Stats Grid */}
      <div style={styles.statsGrid}>
        {stats.map((stat, index) => (
          <div key={index} style={styles.statCard}>
            <span style={{ fontSize: "2rem" }}>{stat.icon}</span>
            <div>
              <p style={styles.statLabel}>{stat.statLabel}</p>
              <h3 style={{ ...styles.statValue, color: stat.color }}>{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div style={styles.mainContent}>
        {/* Quick Actions */}
        <section style={styles.section}>
          <h3 style={styles.sectionTitle}>Quick Actions</h3>
          <div style={styles.buttonGroup}>
            <Link to="/admin/manage-products" style={styles.link}>
              <button style={styles.primaryBtn}>📦 Manage Products</button>
            </Link>
            <Link to="/products" style={styles.link}>
              <button style={styles.secondaryBtn}>🌐 View Live Site</button>
            </Link>
          </div>
        </section>

        {/* Modules Roadmap */}
        <section style={styles.section}>
          <h3 style={styles.sectionTitle}>System Modules</h3>
          <div style={styles.moduleList}>
            <div style={styles.moduleItem}>✅ Product Management (Active)</div>
            <div style={styles.moduleItemPending}>⏳ Orders Management (Upcoming)</div>
            <div style={styles.moduleItemPending}>⏳ User Management (Upcoming)</div>
            <div style={styles.moduleItemPending}>⏳ Analytics & Reports (Upcoming)</div>
          </div>
        </section>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    backgroundColor: "#f7fafc",
    minHeight: "100vh",
    fontFamily: "'Inter', sans-serif",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },
  title: { margin: 0, color: "#1a202c" },
  subtitle: { margin: "5px 0 0", color: "#718096" },
  logoutBtn: {
    padding: "10px 20px",
    backgroundColor: "#feb2b2",
    color: "#9b2c2c",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginBottom: "30px",
  },
  statCard: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    gap: "15px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
  },
  statLabel: { margin: 0, color: "#718096", fontSize: "14px" },
  statValue: { margin: 0, fontSize: "24px", fontWeight: "bold" },
  mainContent: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "30px",
  },
  section: {
    backgroundColor: "#fff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
  },
  sectionTitle: { marginTop: 0, marginBottom: "20px", color: "#2d3748", borderBottom: "2px solid #edf2f7", paddingBottom: "10px" },
  buttonGroup: { display: "flex", flexWrap: "wrap", gap: "15px" },
  link: { textDecoration: "none" },
  primaryBtn: {
    padding: "12px 24px",
    backgroundColor: "#2d3748",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.2s",
  },
  secondaryBtn: {
    padding: "12px 24px",
    backgroundColor: "#edf2f7",
    color: "#2d3748",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  moduleList: { display: "flex", flexDirection: "column", gap: "10px" },
  moduleItem: { padding: "10px", backgroundColor: "#f0fff4", borderRadius: "6px", color: "#276749", fontWeight: "500" },
  moduleItemPending: { padding: "10px", backgroundColor: "#fffaf0", borderRadius: "6px", color: "#9c4221", border: "1px dashed #f6ad55" },
};
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();

  // State for form and UI management
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate a brief delay for a better UX feel
    setTimeout(() => {
      const result = login(email, password);

      if (result.success && result.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        setError("Invalid admin credentials. Please try again.");
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h2 style={styles.title}>Admin Portal 🔐</h2>
          <p style={styles.subtitle}>Please sign in to manage SmartCart</p>
        </div>

        <form onSubmit={handleAdminLogin}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Admin Email</label>
            <input
              style={styles.input}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@gmail.com"
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              style={styles.input}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          {error && <div style={styles.errorMsg}>{error}</div>}

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.button,
              backgroundColor: loading ? "#a0aec0" : "#2d3748",
            }}
          >
            {loading ? "Authenticating..." : "Login to Dashboard"}
          </button>
        </form>

        <div style={styles.footer}>
          <p style={styles.demoText}>
            <strong>Demo:</strong> admin@gmail.com / admin123
          </p>
        </div>
      </div>
    </div>
  );
}

// Internal styles to keep the file clean (Can be moved to src/styles/main.css later)
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "80vh",
    fontFamily: "'Inter', sans-serif",
  },
  card: {
    backgroundColor: "#fff",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "400px",
  },
  header: {
    textAlign: "center",
    marginBottom: "30px",
  },
  title: {
    margin: "0",
    fontSize: "24px",
    color: "#1a202c",
  },
  subtitle: {
    color: "#718096",
    fontSize: "14px",
    marginTop: "8px",
  },
  inputGroup: {
    marginBottom: "20px",
  },
  label: {
    display: "block",
    marginBottom: "8px",
    fontSize: "14px",
    fontWeight: "600",
    color: "#4a5568",
  },
  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #e2e8f0",
    fontSize: "16px",
    boxSizing: "border-box",
    outline: "none",
    transition: "border 0.2s",
  },
  button: {
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    color: "white",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "10px",
    transition: "all 0.2s",
  },
  errorMsg: {
    color: "#e53e3e",
    fontSize: "13px",
    marginBottom: "15px",
    textAlign: "center",
    fontWeight: "500",
  },
  footer: {
    marginTop: "25px",
    textAlign: "center",
    borderTop: "1px solid #edf2f7",
    paddingTop: "15px",
  },
  demoText: {
    fontSize: "12px",
    color: "#a0aec0",
  },
};
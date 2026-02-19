import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Determine where to send the user after login (redirect back or home)
  const from = location.state?.from?.pathname || "/";

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate a short network delay
    setTimeout(() => {
      const result = login(email, password);

      if (result.success) {
        // If the user is an admin, always go to dashboard, else go to 'from'
        if (result.role === "admin") {
          navigate("/admin/dashboard");
        } else {
          navigate(from, { replace: true });
        }
      } else {
        setError(result.message);
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div style={styles.container}>
      <div style={styles.loginCard}>
        <div style={styles.header}>
          <h2 style={styles.title}>Welcome Back! 👋</h2>
          <p style={styles.subtitle}>Please enter your details to sign in.</p>
        </div>

        {error && <div style={styles.errorBanner}>{error}</div>}

        <form onSubmit={handleLogin}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              style={styles.input}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. user@gmail.com"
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

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.loginBtn,
              backgroundColor: loading ? "#a0aec0" : "#2d3748",
            }}
          >
            {loading ? "Signing in..." : "Login to SmartCart"}
          </button>
        </form>

        <p style={styles.signupText}>
          Don’t have an account? <Link to="/signup" style={styles.link}>Create one</Link>
        </p>

        <div style={styles.demoBox}>
          <p style={{ margin: "0 0 5px", fontWeight: "bold", fontSize: "12px" }}>Demo Access:</p>
          <code style={styles.code}>User: user@gmail.com / 1234</code>
          <br />
          <code style={styles.code}>Admin: admin@gmail.com / admin123</code>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "80vh",
    backgroundColor: "#f7fafc",
    padding: "20px",
    fontFamily: "'Inter', sans-serif",
  },
  loginCard: {
    backgroundColor: "#fff",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
    width: "100%",
    maxWidth: "420px",
  },
  header: { textAlign: "center", marginBottom: "30px" },
  title: { margin: "0", fontSize: "24px", color: "#1a202c" },
  subtitle: { color: "#718096", fontSize: "14px", marginTop: "8px" },
  errorBanner: {
    backgroundColor: "#fff5f5",
    color: "#c53030",
    padding: "12px",
    borderRadius: "8px",
    fontSize: "14px",
    textAlign: "center",
    marginBottom: "20px",
    border: "1px solid #feb2b2",
  },
  inputGroup: { marginBottom: "20px" },
  label: { display: "block", marginBottom: "8px", fontSize: "14px", fontWeight: "600", color: "#4a5568" },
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
  loginBtn: {
    width: "100%",
    padding: "14px",
    border: "none",
    borderRadius: "8px",
    color: "white",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  signupText: { textAlign: "center", marginTop: "20px", fontSize: "14px", color: "#718096" },
  link: { color: "#3182ce", textDecoration: "none", fontWeight: "600" },
  demoBox: {
    marginTop: "30px",
    padding: "15px",
    backgroundColor: "#edf2f7",
    borderRadius: "8px",
    color: "#4a5568",
  },
  code: { fontSize: "11px", fontFamily: "monospace" },
};
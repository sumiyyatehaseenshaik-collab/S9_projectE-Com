import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    agree: false
  });
  
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleInput = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setError("");

    // Basic Validations
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }
    if (!formData.agree) {
      setError("Please agree to the Terms & Conditions.");
      return;
    }

    setLoading(true);

    // Simulate short delay
    setTimeout(() => {
      const result = signup(formData.name, formData.email, formData.password);

      if (result.success) {
        navigate("/");
      } else {
        setError("Signup failed. Please try again.");
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <div style={styles.container}>
      <div style={styles.signupCard}>
        <div style={styles.header}>
          <h2 style={styles.title}>Create Account 🚀</h2>
          <p style={styles.subtitle}>Join SmartCart and start shopping today.</p>
        </div>

        {error && <div style={styles.errorBanner}>{error}</div>}

        <form onSubmit={handleSignup}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Full Name</label>
            <input
              style={styles.input}
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleInput}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              style={styles.input}
              type="email"
              name="email"
              placeholder="email@example.com"
              value={formData.email}
              onChange={handleInput}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              style={styles.input}
              type="password"
              name="password"
              placeholder="Min. 6 characters"
              value={formData.password}
              onChange={handleInput}
              required
            />
          </div>

          <div style={styles.checkboxGroup}>
            <input 
              type="checkbox" 
              name="agree" 
              id="agree" 
              checked={formData.agree}
              onChange={handleInput}
              style={styles.checkbox}
            />
            <label htmlFor="agree" style={styles.checkboxLabel}>
              I agree to the <span style={styles.linkText}>Terms & Privacy Policy</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.signupBtn,
              backgroundColor: loading ? "#a0aec0" : "#2d3748",
            }}
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <p style={styles.footerText}>
          Already have an account? <Link to="/login" style={styles.linkText}>Login</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "85vh",
    backgroundColor: "#f7fafc",
    padding: "20px",
    fontFamily: "'Inter', sans-serif",
  },
  signupCard: {
    backgroundColor: "#fff",
    padding: "40px",
    borderRadius: "16px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
    width: "100%",
    maxWidth: "450px",
  },
  header: { textAlign: "center", marginBottom: "30px" },
  title: { margin: "0", fontSize: "26px", color: "#1a202c" },
  subtitle: { color: "#718096", fontSize: "14px", marginTop: "8px" },
  errorBanner: {
    backgroundColor: "#fff5f5",
    color: "#c53030",
    padding: "12px",
    borderRadius: "8px",
    fontSize: "14px",
    marginBottom: "20px",
    border: "1px solid #feb2b2",
    textAlign: "center"
  },
  inputGroup: { marginBottom: "18px" },
  label: { display: "block", marginBottom: "8px", fontSize: "14px", fontWeight: "600", color: "#4a5568" },
  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #e2e8f0",
    fontSize: "15px",
    boxSizing: "border-box",
    outline: "none",
  },
  checkboxGroup: { display: "flex", alignItems: "center", gap: "10px", marginBottom: "25px" },
  checkboxLabel: { fontSize: "13px", color: "#718096", cursor: "pointer" },
  signupBtn: {
    width: "100%",
    padding: "14px",
    border: "none",
    borderRadius: "8px",
    color: "white",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.2s",
  },
  footerText: { textAlign: "center", marginTop: "20px", fontSize: "14px", color: "#718096" },
  linkText: { color: "#3182ce", textDecoration: "none", fontWeight: "600" },
};
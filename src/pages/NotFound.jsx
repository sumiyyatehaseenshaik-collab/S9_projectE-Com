import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  
  // Trigger alert when the component mounts
  useEffect(() => {
    alert("Oops! The page you are looking for doesn't exist. 🕵️‍♂️");
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        {/* Visual Element */}
        <h1 style={styles.errorCode}>404</h1>
        
        {/* Icon/Emoji */}
        <div style={styles.icon}>🕵️‍♂️</div>

        <h2 style={styles.title}>Lost in Space?</h2>
        <p style={styles.description}>
          The page you're looking for might have been removed, had its name changed, 
          or is temporarily unavailable. 
        </p>

        {/* Action Buttons */}
        <div style={styles.buttonGroup}>
          <Link to="/">
            <button style={styles.primaryBtn}>Return Home</button>
          </Link>
          <Link to="/products">
            <button style={styles.secondaryBtn}>Browse Shop</button>
          </Link>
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
    textAlign: "center",
    fontFamily: "'Inter', sans-serif",
    backgroundColor: "#fff",
    padding: "20px",
  },
  content: {
    maxWidth: "500px",
  },
  errorCode: {
    fontSize: "120px",
    margin: 0,
    fontWeight: "900",
    color: "#edf2f7", // Light gray background text
    position: "relative",
    lineHeight: "1",
  },
  icon: {
    fontSize: "60px",
    marginTop: "-40px",
    marginBottom: "20px",
  },
  title: {
    fontSize: "28px",
    color: "#1a202c",
    marginBottom: "10px",
  },
  description: {
    color: "#718096",
    fontSize: "16px",
    lineHeight: "1.6",
    marginBottom: "30px",
  },
  buttonGroup: {
    display: "flex",
    gap: "15px",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  primaryBtn: {
    padding: "12px 25px",
    backgroundColor: "#2d3748",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.2s",
  },
  secondaryBtn: {
    padding: "12px 25px",
    backgroundColor: "transparent",
    color: "#2d3748",
    border: "2px solid #2d3748",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.2s",
  },
};

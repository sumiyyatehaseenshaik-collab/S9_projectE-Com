import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  // 1. Handle Loading State
  // If your AuthContext checks for a token in localStorage, 
  // show nothing (or a spinner) until the check is done.
  if (loading) {
    return <div style={{ padding: "20px", textAlign: "center" }}>Loading...</div>;
  }

  // 2. Not Logged In
  if (!user) {
    // Redirect to login, but save the current location so we can redirect back after login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 3. Admin Check
  // If the route is for admins only but the user is a regular customer
  if (adminOnly && user.role !== "admin") {
    alert("Access Denied: Admins Only ❌");
    return <Navigate to="/" replace />;
  }

  // 4. Authorized
  return children;
}
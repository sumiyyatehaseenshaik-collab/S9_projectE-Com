import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // Crucial for Protected Routes

  // Load user from localStorage on initial mount
  useEffect(() => {
    const savedUser = localStorage.getItem("Smartcart_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error("Failed to parse user data", error);
        localStorage.removeItem("Smartcart_user");
      }
    }
    setLoading(false); // Authentication check is complete
  }, []);

  // Login function
  const login = (email, password) => {
    // Demo Database
    const demoUsers = [
      { name: "Sumiyya", email: "user@gmail.com", password: "1234", role: "user" },
      { name: "Admin", email: "admin@gmail.com", password: "admin123", role: "admin" },
    ];

    const found = demoUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (found) {
      const userData = { 
        name: found.name, 
        email: found.email, 
        role: found.role,
        loginDate: new Date().toISOString() 
      };
      
      setUser(userData);
      localStorage.setItem("Smartcart_user", JSON.stringify(userData));
      return { success: true, role: found.role };
    }

    return { success: false, message: "Invalid email or password" };
  };

  // Signup function
  const signup = (name, email, password) => {
    // In a real app, you'd send this to a backend API
    const newUser = { name, email, role: "user" };
    setUser(newUser);
    localStorage.setItem("Smartcart_user", JSON.stringify(newUser));
    // We don't store passwords in plain text localStorage for better habits
    return { success: true };
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem("Smartcart_user");
  };

  // Publicly exposed values
  const value = {
    user,
    loading,
    isAdmin: user?.role === "admin", // Helper property
    login,
    signup,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children} 
    </AuthContext.Provider>
  );
}

// Custom hook for easy access
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
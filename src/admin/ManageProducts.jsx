import { useState } from "react";
import productsData from "../data/products";

export default function ManageProducts() {
  const [products, setProducts] = useState(productsData);
  const [searchTerm, setSearchTerm] = useState("");

  // Filter products based on search
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product? This action cannot be undone.")) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h2 style={styles.title}>Inventory Management 🛠️</h2>
          <p style={styles.subtitle}>Add, edit, or remove products from SmartCart</p>
        </div>
        <button style={styles.addBtn} onClick={() => alert("Add Product Modal coming soon!")}>
          + Add New Product
        </button>
      </div>

      {/* Search and Filters */}
      <div style={styles.filterBar}>
        <input
          type="text"
          placeholder="Search by product name..."
          style={styles.searchInput}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div style={styles.countText}>
          Showing {filteredProducts.length} products
        </div>
      </div>

      {/* Product Table */}
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHeaderRow}>
              <th style={styles.th}>Product</th>
              <th style={styles.th}>Category</th>
              <th style={styles.th}>Price</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((p) => (
              <tr key={p.id} style={styles.tableRow}>
                <td style={styles.td}>
                  <div style={styles.productInfo}>
                    <div style={styles.imagePlaceholder}>📦</div>
                    <span style={styles.productName}>{p.name}</span>
                  </div>
                </td>
                <td style={styles.td}>
                  <span style={styles.categoryBadge}>{p.category}</span>
                </td>
                <td style={styles.td}>
                  <b style={{ color: "#2d3748" }}>₹ {p.price}</b>
                </td>
                <td style={styles.td}>
                  <div style={styles.actionGroup}>
                    <button 
                      style={styles.editBtn} 
                      onClick={() => alert(`Editing ${p.name}...`)}
                    >
                      Edit ✏️
                    </button>
                    <button 
                      style={styles.deleteBtn} 
                      onClick={() => handleDelete(p.id)}
                    >
                      Delete ❌
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {filteredProducts.length === 0 && (
          <div style={styles.noResults}>No products found matching "{searchTerm}"</div>
        )}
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
    marginBottom: "25px",
  },
  title: { margin: 0, color: "#1a202c", fontSize: "24px" },
  subtitle: { margin: "5px 0 0", color: "#718096", fontSize: "14px" },
  addBtn: {
    padding: "10px 20px",
    backgroundColor: "#3182ce",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
  },
  filterBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    gap: "15px",
  },
  searchInput: {
    flex: 1,
    padding: "12px 15px",
    borderRadius: "8px",
    border: "1px solid #e2e8f0",
    fontSize: "14px",
    outline: "none",
  },
  countText: { color: "#718096", fontSize: "14px" },
  tableWrapper: {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
    overflow: "hidden",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "left",
  },
  tableHeaderRow: {
    backgroundColor: "#edf2f7",
    color: "#4a5568",
    fontSize: "13px",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  },
  th: { padding: "15px 20px", fontWeight: "600" },
  tableRow: { borderBottom: "1px solid #edf2f7", transition: "0.2s" },
  td: { padding: "15px 20px", fontSize: "15px" },
  productInfo: { display: "flex", alignItems: "center", gap: "12px" },
  imagePlaceholder: {
    width: "35px",
    height: "35px",
    backgroundColor: "#f1f5f9",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "6px",
  },
  productName: { fontWeight: "500", color: "#2d3748" },
  categoryBadge: {
    backgroundColor: "#ebf8ff",
    color: "#2b6cb0",
    padding: "4px 10px",
    borderRadius: "12px",
    fontSize: "12px",
    fontWeight: "600",
  },
  actionGroup: { display: "flex", gap: "10px" },
  editBtn: {
    padding: "6px 12px",
    backgroundColor: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
  },
  deleteBtn: {
    padding: "6px 12px",
    backgroundColor: "#fff5f5",
    color: "#c53030",
    border: "1px solid #feb2b2",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
  },
  noResults: { padding: "40px", textAlign: "center", color: "#a0aec0" }
};
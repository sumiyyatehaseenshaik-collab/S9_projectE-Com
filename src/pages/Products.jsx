import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Get unique categories from products list
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  // Filter Logic
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h2 style={styles.title}>Explore Our Collection 🛍️</h2>
        <p style={styles.subtitle}>{filteredProducts.length} items found</p>
      </header>

      {/* Toolbar: Search and Filter */}
      <div style={styles.toolbar}>
        <input
          type="text"
          placeholder="Search for products..."
          style={styles.searchInput}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div style={styles.filterGroup}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                ...styles.filterBtn,
                backgroundColor: selectedCategory === cat ? "#2d3748" : "#fff",
                color: selectedCategory === cat ? "#fff" : "#2d3748",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div style={styles.grid}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div style={styles.noResults}>
          <h3>No products found match your search. 🔍</h3>
          <button style={styles.resetBtn} onClick={() => {setSearchTerm(""); setSelectedCategory("All");}}>
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding: "40px 5%", maxWidth: "1200px", margin: "0 auto", fontFamily: "'Inter', sans-serif" },
  header: { marginBottom: "30px" },
  title: { fontSize: "28px", color: "#1a202c", margin: 0 },
  subtitle: { color: "#718096", marginTop: "5px" },
  
  toolbar: { 
    display: "flex", justifyContent: "space-between", alignItems: "center", 
    flexWrap: "wrap", gap: "20px", marginBottom: "40px" 
  },
  searchInput: {
    padding: "12px 20px", borderRadius: "8px", border: "1px solid #e2e8f0",
    width: "100%", maxWidth: "400px", outline: "none", fontSize: "16px"
  },
  filterGroup: { display: "flex", gap: "10px", flexWrap: "wrap" },
  filterBtn: {
    padding: "8px 16px", borderRadius: "20px", border: "1px solid #2d3748",
    cursor: "pointer", fontWeight: "600", transition: "0.2s", fontSize: "14px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "30px",
    justifyItems: "center"
  },
  
  noResults: { textAlign: "center", padding: "100px 0", color: "#718096" },
  resetBtn: { 
    marginTop: "15px", padding: "10px 20px", backgroundColor: "#3182ce", 
    color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" 
  }
};

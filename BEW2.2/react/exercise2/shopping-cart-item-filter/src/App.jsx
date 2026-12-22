import React, { useState } from "react";

// Test data - Do not modify
const items = [
  { id: 1, name: "T-shirt", price: 20, onSale: true },
  { id: 2, name: "Jeans", price: 50, onSale: false },
  { id: 3, name: "Socks", price: 5, onSale: true },
  { id: 4, name: "Hat", price: 15, onSale: false },
  { id: 5, name: "Shoes", price: 65, onSale: true },
];

function App() {
  const [showSaleOnly, setShowSaleOnly] = useState(false);

  const displayedItems = showSaleOnly
    ? items.filter((item) => item.onSale)
    : items;

  const toggleFilter = () => {
    setShowSaleOnly((prev) => !prev);
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "20px auto",
        fontFamily: "sans-serif",
      }}
    >
      <h1>Shopping Cart</h1>

      <button
        onClick={toggleFilter}
        style={{
          backgroundColor: "#3b82f6",
          color: "white",
          border: "none",
          padding: "10px 16px",
          borderRadius: "4px",
          cursor: "pointer",
          fontSize: "14px",
          marginBottom: "16px",
        }}
      >
        {showSaleOnly ? "Show All Items" : "Show Sale Items Only"}
      </button>

      <div>
        {displayedItems.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              border: "1px solid #e5e7eb",
              borderRadius: "6px",
              padding: "14px 16px",
              marginBottom: "10px",
            }}
          >
            <div>
              <span style={{ fontWeight: "bold", marginRight: "10px" }}>
                {item.name}
              </span>
              {item.onSale && (
                <span
                  style={{
                    backgroundColor: "#ef4444",
                    color: "white",
                    fontSize: "12px",
                    fontWeight: "bold",
                    padding: "3px 8px",
                    borderRadius: "4px",
                  }}
                >
                  On Sale!
                </span>
              )}
            </div>
            <span style={{ fontWeight: "bold" }}>${item.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

"use client";

import { useState } from "react";

const menuData = {
  Electronics: {
    Phones:  ["iPhone 15", "Samsung S24", "Google Pixel"],
    Laptops: ["MacBook Pro", "Dell XPS", "Lenovo Legion"],
  },
  Fashion: {
    Men:   ["T-Shirts", "Sneakers", "Jackets"],
    Women: ["Dresses", "Heels", "Handbags"],
  },
};

export default function NestedHoverPage() {
  const [activeParent, setActiveParent] = useState(null);
  const [activeChild,  setActiveChild]  = useState(null);
  const [selectedItem, setSelectedItem] = useState(null); // tracks last clicked item

  const handleParentEnter = (parent) => {
    setActiveParent(parent);
    setActiveChild(null);
  };

  const handleParentLeave = () => {
    setActiveParent(null);
    setActiveChild(null);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "48px 60px",
        fontFamily: "'Segoe UI', sans-serif",
        background: "#f8fafc",
      }}
    >
      <h1 style={{ fontSize: "26px", color: "#0f172a", marginBottom: "6px" }}>
        Nested Hover Lab
      </h1>
      <p style={{ color: "#94a3b8", fontSize: "14px", marginBottom: "48px" }}>
        Hover parent → child → nested panel. Click any item to select it.
      </p>

      {/* ── Breadcrumb — great for Cypress state assertions ── */}
      <div
        data-testid="breadcrumb"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginBottom: "32px",
          fontSize: "13px",
          color: "#64748b",
          minHeight: "24px",
        }}
      >
        {activeParent ? (
          <>
            <span data-testid="breadcrumb-parent" style={{ fontWeight: 600, color: "#6366f1" }}>
              {activeParent}
            </span>
            {activeChild && (
              <>
                <span style={{ color: "#cbd5e1" }}>›</span>
                <span data-testid="breadcrumb-child" style={{ fontWeight: 600, color: "#0ea5e9" }}>
                  {activeChild}
                </span>
              </>
            )}
          </>
        ) : (
          <span data-testid="breadcrumb-idle" style={{ color: "#cbd5e1" }}>
            Hover a category to begin
          </span>
        )}
      </div>

      {/* ── Parent Categories ── */}
      <div
        data-testid="menu-root"
        style={{ display: "flex", gap: "40px" }}
      >
        {Object.keys(menuData).map((parent) => (
          <div
            key={parent}
            data-testid={`parent-zone-${parent}`}
            style={{ position: "relative" }}
            onMouseEnter={() => handleParentEnter(parent)}
            onMouseLeave={handleParentLeave}
          >
            {/* Parent Tab */}
            <div
              data-testid={`parent-${parent}`}
              data-active={activeParent === parent}
              style={{
                padding: "12px 24px",
                border: `1px solid ${activeParent === parent ? "#6366f1" : "#e2e8f0"}`,
                borderRadius: "8px",
                cursor: "pointer",
                background: activeParent === parent ? "#eef2ff" : "#fff",
                color: activeParent === parent ? "#4f46e5" : "#334155",
                fontWeight: 600,
                fontSize: "15px",
                transition: "all 0.15s ease",
                userSelect: "none",
              }}
            >
              {parent}
              <span style={{ marginLeft: "8px", fontSize: "11px", opacity: 0.6 }}>▾</span>
            </div>

            {/* Child Menu */}
            {activeParent === parent && (
              <div
                data-testid={`child-menu-${parent}`}
                style={{
                  position: "absolute",
                  top: "52px",
                  left: "0",
                  width: "200px",
                  padding: "8px",
                  border: "1px solid #e2e8f0",
                  borderRadius: "10px",
                  background: "#fff",
                  boxShadow: "0 12px 32px rgba(0,0,0,0.10)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                  zIndex: 1000,
                }}
              >
                {Object.keys(menuData[parent]).map((child) => (
                  <div
                    key={child}
                    data-testid={`child-${child}`}
                    data-parent={parent}
                    data-active={activeChild === child}
                    onMouseEnter={() => setActiveChild(child)}
                    style={{
                      padding: "10px 12px",
                      borderRadius: "7px",
                      cursor: "pointer",
                      background: activeChild === child ? "#f0f9ff" : "transparent",
                      color: activeChild === child ? "#0284c7" : "#475569",
                      fontWeight: activeChild === child ? 600 : 400,
                      fontSize: "14px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      transition: "all 0.12s ease",
                    }}
                  >
                    {child}
                    <span style={{ opacity: 0.4, fontSize: "12px" }}>›</span>
                  </div>
                ))}
              </div>
            )}

            {/* Nested Panel — bridged via the same parent zone */}
            {activeParent === parent && activeChild && (
              <div
                data-testid={`nested-panel-${activeChild}`}
                data-parent={activeParent}
                data-child={activeChild}
                style={{
                  position: "absolute",
                  top: "52px",
                  left: "220px",
                  width: "240px",
                  padding: "12px",
                  border: "1px solid #e2e8f0",
                  borderRadius: "10px",
                  background: "#fff",
                  boxShadow: "0 12px 32px rgba(0,0,0,0.10)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                  zIndex: 1000,
                  animation: "panelIn 0.15s ease forwards",
                }}
              >
                <p
                  data-testid="nested-panel-title"
                  style={{
                    margin: "0 0 8px",
                    fontSize: "11px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    color: "#94a3b8",
                    padding: "0 4px",
                  }}
                >
                  {activeChild}
                </p>

                {menuData[activeParent][activeChild].map((item, index) => (
                  <div
                    key={index}
                    data-testid={`nested-item-${item.replace(/\s+/g, "-")}`}
                    data-item-name={item}
                    data-item-index={index}
                    data-parent={activeParent}
                    data-child={activeChild}
                    onClick={() =>
                      setSelectedItem({ item, parent: activeParent, child: activeChild })
                    }
                    style={{
                      padding: "10px 12px",
                      borderRadius: "7px",
                      border: `1px solid ${
                        selectedItem?.item === item ? "#bae6fd" : "#f1f5f9"
                      }`,
                      background:
                        selectedItem?.item === item ? "#f0f9ff" : "#fafafa",
                      color:
                        selectedItem?.item === item ? "#0284c7" : "#334155",
                      fontSize: "14px",
                      cursor: "pointer",
                      fontWeight: selectedItem?.item === item ? 600 : 400,
                      transition: "all 0.12s ease",
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ── Selected Item Result — Cypress assertion target ── */}
      <div
        data-testid="selected-item-box"
        style={{
          marginTop: "60px",
          padding: "16px 20px",
          borderRadius: "10px",
          border: `1px solid ${selectedItem ? "#86efac" : "#e2e8f0"}`,
          background: selectedItem ? "#f0fdf4" : "#fff",
          width: "fit-content",
          minWidth: "280px",
          transition: "all 0.2s ease",
        }}
      >
        {selectedItem ? (
          <>
            <p style={{ margin: "0 0 4px", fontSize: "12px", color: "#86efac", fontWeight: 700 }}>
              ITEM SELECTED
            </p>
            <p
              data-testid="selected-item-name"
              style={{ margin: 0, fontSize: "17px", fontWeight: 700, color: "#15803d" }}
            >
              {selectedItem.item}
            </p>
            <p
              data-testid="selected-item-path"
              style={{ margin: "4px 0 0", fontSize: "12px", color: "#86efac" }}
            >
              <span data-testid="selected-item-parent">{selectedItem.parent}</span>
              {" › "}
              <span data-testid="selected-item-child">{selectedItem.child}</span>
            </p>
          </>
        ) : (
          <p
            data-testid="selected-item-idle"
            style={{ margin: 0, fontSize: "14px", color: "#94a3b8" }}
          >
            No item selected yet
          </p>
        )}
      </div>

      {/* ── Menu State Summary — useful for Cypress snapshot checks ── */}
      <div
        data-testid="menu-state"
        data-active-parent={activeParent ?? ""}
        data-active-child={activeChild ?? ""}
        data-selected-item={selectedItem?.item ?? ""}
        style={{ display: "none" }}
      />

      {/* Info */}
      <div style={{ marginTop: "60px", color: "#94a3b8", fontSize: "13px" }}>
        <p>Hover parent categories, then child items, to reveal nested panels.</p>
        <p>Click any nested item to record a selection. Simulates multi-layered ecommerce navigation.</p>
      </div>

      <style>{`
        @keyframes panelIn {
          from { opacity: 0; transform: translateX(-6px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
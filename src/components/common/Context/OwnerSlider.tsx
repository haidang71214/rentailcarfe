"use client";

import React from "react";
import Link from "next/link";
import { Car, ClipboardList, PlusCircle } from "lucide-react";

export default function OwnerNavSlide() {
  return (
    <aside
      style={{
        width: "256px",
        height: "100vh",
        backgroundColor: "#1f2937",
        color: "#ffffff",
        display: "flex",
        flexDirection: "column",
        boxShadow: "2px 0 5px rgba(0,0,0,0.2)",
        marginLeft: "-8px",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "1.5rem",
          borderBottom: "1px solid #374151",
        }}
      >
        <h2
          style={{
            fontSize: "1.5rem",
            fontWeight: "bold",
            textAlign: "center",
            letterSpacing: "0.02em",
          }}
        >
          Owner Panel
        </h2>
      </div>

      {/* Menu */}
      <div style={{ display: "block", flex: 1, padding: "1rem" }}>
        {/* Quản lý xe */}
        <div style={{ marginBottom: "0.5rem" }}>
          <Link
            href="/owner/mycars"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              padding: "0.75rem",
              borderRadius: "0.5rem",
              color: "#d1d5db",
              textDecoration: "none",
              fontSize: "0.875rem",
              fontWeight: "500",
              transition: "background-color 0.2s ease",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = "#374151")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "transparent")
            }
          >
            <Car size={20} style={{ color: "#9ca3af" }} />
            <span>Quản lý xe</span>
          </Link>
        </div>

        {/* Xe đang cho thuê */}
        <div style={{ marginBottom: "0.5rem" }}>
          <Link
            href="/owner/rented-cars"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              padding: "0.75rem",
              borderRadius: "0.5rem",
              color: "#d1d5db",
              textDecoration: "none",
              fontSize: "0.875rem",
              fontWeight: "500",
              transition: "background-color 0.2s ease",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = "#374151")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "transparent")
            }
          >
            <ClipboardList size={20} style={{ color: "#9ca3af" }} />
            <span>Xe đang cho thuê</span>
          </Link>
        </div>

        {/* Đăng xe */}
        <div style={{ marginBottom: "0.5rem" }}>
          <Link
            href="/owner/add-car"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              padding: "0.75rem",
              borderRadius: "0.5rem",
              color: "#d1d5db",
              textDecoration: "none",
              fontSize: "0.875rem",
              fontWeight: "500",
              transition: "background-color 0.2s ease",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = "#374151")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "transparent")
            }
          >
            <PlusCircle size={20} style={{ color: "#9ca3af" }} />
            <span>Đăng xe</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}

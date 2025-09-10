"use client";
import { useAuth } from "@/components/common/Context/AuthContext";
import OwnerNavSlide from "@/components/common/Context/OwnerSlider";
import { fetchListCar } from "@/fetchApi";
import { VehicleResponse } from "@/Interface";
import React, { useEffect, useState } from "react";

export default function OwnerCarsList() {
  const { user } = useAuth();
  const [cars, setCars] = useState<VehicleResponse[] | null>(null);

  useEffect(() => {
    const resListCar = async () => {
      try {
        const res = await fetchListCar();
        setCars(res.data.results);
      } catch (err) {
        console.error("Lỗi fetch danh sách xe:", err);
      }
    };
    if (user?.id) {
      resListCar();
    }
  }, [user?.id]);

  return (
    <div style={{display:'flex'}}>
      <OwnerNavSlide/>
 
      <div>
      <div style={{ marginLeft:"100px",padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ marginBottom: "20px", fontSize: "24px", color: "#333" }}>
        Danh sách xe của bạn
      </h1>

      {cars ? (
        <div
          style={{
            display: "grid",
           gridTemplateColumns: "repeat(4, 1fr)",

            gap: "20px",
          }}
        >
          {cars.map((car) => (
            <div
              key={car.name}
              style={{
                backgroundColor: "#fff",
                borderRadius: "10px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Hình ảnh */}
              <img
                src={car.imageUrl[0] || "/placeholder.png"}
                alt={car.name}
                style={{
                  width: "100%",
                  height: "160px",
                  objectFit: "cover",
                }}
              />

              {/* Nội dung */}
              <div style={{ padding: "15px", flex: 1 }}>
                <h2
                  style={{
                    margin: "0 0 8px 0",
                    fontSize: "18px",
                    fontWeight: "bold",
                    color: "#222",
                  }}
                >
                  {car.name}
                </h2>
                <p style={{ margin: "0 0 5px 0", color: "#555" }}>
                  Thương hiệu: <strong>{car.brand}</strong>
                </p>
                <p style={{ margin: "0 0 5px 0", color: "#555" }}>
                  Trạng thái: {car.status}
                </p>
                <p style={{ margin: "0 0 5px 0", color: "#555" }}>
                  Giá: <strong>{car.price.toLocaleString()} VND</strong>
                </p>
                <p style={{ margin: "0 0 5px 0", color: "#f59e0b" }}>
                  ⭐ {car.star}
                </p>
              </div>

              {/* Actions */}
              <div
                style={{
                  padding: "10px 15px",
                  borderTop: "1px solid #eee",
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "10px",
                }}
              >
                <button
                  style={{
                    flex: 1,
                    padding: "8px",
                    backgroundColor: "#3b82f6",
                    color: "#fff",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  Update
                </button>
                <button
                  style={{
                    flex: 1,
                    padding: "8px",
                    backgroundColor: "#ef4444",
                    color: "#fff",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p>Đang tải danh sách xe...</p>
      )}
    </div>
    </div>
    </div>
    
  );
}

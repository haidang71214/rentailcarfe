"use client";
import { useAuth } from "@/components/common/Context/AuthContext";
import OwnerNavSlide from "@/components/common/Context/OwnerSlider";
import { fetchListCar } from "@/fetchApi";
import {
  VehicleResponse,
  VehicleType,
  VehicleStatus,
  BrandEnums,
} from "@/Interface";
import { useRouter } from "next/navigation";

import React, { useEffect, useState } from "react";

export default function OwnerCarsList() {
  const { user } = useAuth();
  const [cars, setCars] = useState<VehicleResponse[] | null>(null);

  // filter states
  const [statusFilter, setStatusFilter] = useState<VehicleStatus | "">("");
  const [brandFilter, setBrandFilter] = useState<BrandEnums | "">("");
  const [typeFilter, setTypeFilter] = useState<VehicleType | "">("");
  const router = useRouter();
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
  
  const moveToDetail = (id: string) => {
    router.push(`/detail-vehicle/${id}`); // chuyển đến trang chi tiết
  };

  // lọc danh sách xe
  const filteredCars =
    cars?.filter((car) => {
      const statusOk = statusFilter ? car.status === statusFilter : true;
      const brandOk = brandFilter ? car.brand === brandFilter : true;
      const typeOk = typeFilter ? car.types === typeFilter : true;
      return statusOk && brandOk && typeOk;
    }) || [];

  return (
    <div style={{ display: "flex" }}>
      <OwnerNavSlide />

      <div style={{ marginLeft: "100px", padding: "20px", fontFamily: "Arial, sans-serif" }}>
        <h1 style={{ marginBottom: "20px", fontSize: "24px", color: "#333" }}>
          Danh sách xe của bạn
        </h1>

        {/* Bộ lọc */}
        <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
          {/* Filter trạng thái */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as VehicleStatus | "")}
            style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
          >
            <option value="">Tất cả trạng thái</option>
            <option value="AVAILABLE">Xe trống</option>
            <option value="RENTED">Xe đang cho thuê</option>
            <option value="MAINTENANCE">Xe bảo trì</option>
          </select>

          {/* Filter hãng xe */}
          <select
            value={brandFilter}
            onChange={(e) => setBrandFilter(e.target.value as BrandEnums | "")}
            style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
          >
            <option value="">Tất cả hãng</option>
            <option value="TOYOTA">Toyota</option>
            <option value="HONDA">Honda</option>
            <option value="FORD">Ford</option>
            <option value="HYUNDAI">Hyundai</option>
            <option value="KIA">Kia</option>
            <option value="BMW">BMW</option>
            <option value="MERCEDES">Mercedes</option>
            <option value="AUDI">Audi</option>
            <option value="YAMAHA">Yamaha</option>
            <option value="SUZUKI">Suzuki</option>
            <option value="VESPA">Vespa</option>
            <option value="PIAGGIO">Piaggio</option>
            <option value="DUCATI">Ducati</option>
            <option value="TRIUMPH">Triumph</option>
          </select>

          {/* Filter loại xe */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as VehicleType | "")}
            style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
          >
            <option value="">Tất cả loại xe</option>
            <option value="CAR">Xe hơi</option>
            <option value="MOTORBIKE">Xe máy</option>
            <option value="BUS">Xe buýt</option>
            <option value="TRUCK">Xe tải</option>
            <option value="BICYCLE">Xe đạp</option>
          </select>
        </div>

        {/* Danh sách xe */}
        {filteredCars.length > 0 ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "20px",
            }}
          >
            {filteredCars.map((car) => (
              <div
                key={car.name}
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "10px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  cursor:'pointer'
                }}
                onClick={()=>{moveToDetail(car.id)}}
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
          <p>Không có xe nào phù hợp bộ lọc</p>
        )}
      </div>
    </div>
  );
}

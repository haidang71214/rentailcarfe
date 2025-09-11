"use client";
import { getDetailVehicle } from "@/fetchApi";
import React, { useEffect, useState } from "react";
import { VehicleResponse } from "@/Interface";

interface DetailVehicleProps {
  params: { id: string };
}

export default function DetailVehicle({ params }: DetailVehicleProps) {
  const { id } = params;
  const [data, setData] = useState<VehicleResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
 
    
    const fetchVehicle = async () => {
      try {
        const res = await getDetailVehicle(id);
        setData(res.data.results); // res.results dựa theo backend bạn gửi
      } catch (err) {
        console.error("Lỗi fetch chi tiết xe:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicle();
  }, [id]);

  if (loading) return <p>Đang tải chi tiết xe...</p>;
  if (!data) return <p>Không tìm thấy xe</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{data.name}</h1>
      <p>Thương hiệu: {data.brand}</p>
      <p>Loại xe: {data.types}</p>
      <p>Trạng thái: {data.status}</p>
      <p>Giá: {data.price.toLocaleString()} VND</p>
      <p>⭐ {data.star}</p>

      {/* Hình ảnh */}
      <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
        {data.imageUrl.map((url, index) => (
          <img
            key={index}
            src={url}
            alt={`${data.name} ${index}`}
            style={{ width: "200px", height: "150px", objectFit: "cover", borderRadius: "8px" }}
          />
        ))}
      </div>

      {/* Reviews */}
      <div style={{ marginTop: "20px" }}>
        <h2>Đánh giá</h2>
        {data.reviews.length > 0 ? (
          data.reviews.map((rev, idx) => (
            <div key={idx} style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
              <p><strong>{rev.user.name}</strong> ({rev.star} ⭐)</p>
              <p>{rev.title}</p>
            </div>
          ))
        ) : (
          <p>Chưa có đánh giá</p>
        )}
      </div>
    </div>
  );
}

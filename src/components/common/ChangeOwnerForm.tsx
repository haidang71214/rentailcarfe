"use client";
import React, { useState } from "react";
import { useAuth } from "./Context/AuthContext";
import { fetchToChangeRole } from "@/fetchApi";
import { toast } from "react-toastify";

export default function ChangeOwnerForm() {
  const { user } = useAuth();
  const [image1, setImage1] = useState<File | null>(null);
  const [image2, setImage2] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!user || !image1 || !image2) return;
    setLoading(true);
    const formData = new FormData();
    formData.append("image1", image1);
    formData.append("image2", image2);
    try {
      await fetchToChangeRole(user.id, formData);
      toast.success("Gửi yêu cầu thành công!");
    } catch (err) {
      console.error(err);
      toast.error("Có lỗi xảy ra!");
    } finally {
      setLoading(false);
    }
  };

  const fileInputStyle: React.CSSProperties = {
    display: "block",
    marginTop: "4px",
    marginBottom: "12px",
  };

  const buttonStyle: React.CSSProperties = {
    backgroundColor: "#35b999",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: 600,
  };

  return (
    <div style={{ padding: "20px", width: "320px", fontFamily: "Arial, sans-serif" }}>
      <h3 style={{ marginBottom: "16px" }}>Gửi yêu cầu trở thành người cho thuê xe</h3>
   <div style={{marginBottom:20}}>
 <label>
        Ảnh CCCD mặt trước
        <input
          type="file"
          onChange={(e) => setImage1(e.target.files?.[0] ?? null)}
          style={fileInputStyle}
        />
      </label>
   </div>
     

      <label>
        Ảnh CCCD mặt sau
        <input
          type="file"
          onChange={(e) => setImage2(e.target.files?.[0] ?? null)}
          style={fileInputStyle}
        />
      </label>

      <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", marginTop: "12px" }}>
        <button
          onClick={handleSubmit}
          style={buttonStyle}
          disabled={loading || !image1 || !image2}
        >
          {loading ? "Đang gửi..." : "Gửi"}
        </button>
      </div>
    </div>
  );
}

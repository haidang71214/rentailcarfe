"use client";
import NavSlide from "@/components/common/Context/NavSlide";
import {
  fetchListToOwner,
  fetchAcceptRequestToOwner,
  fetchRejectRequestToOwner,
} from "@/fetchApi";
import { ToOwnerRequestStatus, ToOwnerResDto } from "@/Interface";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function ApprovaPage() {
  const [requestData, setRequestData] = useState<ToOwnerResDto[]>([]);

  // load lại danh sách
  const loadData = async () => {
    try {
      const response = await fetchListToOwner();
      const data: ToOwnerResDto[] = response.data.results;
      setRequestData(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // accept
  const handleAccept = async (id: string) => {
    try {
      await fetchAcceptRequestToOwner(id);
      toast.success("Đã duyệt yêu cầu!");
      loadData();
    } catch (error) {
      console.error(error);
      toast.error("Lỗi khi duyệt!");
    }
  };

  // reject
  const handleReject = async (id: string) => {
    try {
      await fetchRejectRequestToOwner(id);
      toast.success("Đã từ chối yêu cầu!");
      loadData();
    } catch (error) {
      console.error(error);
      toast.error("Lỗi khi từ chối!");
    }
  };
  const checkApprovePending = (item: ToOwnerResDto)=>{
     if(item.status === ToOwnerRequestStatus.APPROVED){
      return <div style={{color: "#666"}}> 
                Đã Accept
              </div>
     }
     else if(item.status === "PENDING") {
      return <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={() => handleAccept(item.id)}
                  style={{
                    padding: "6px 12px",
                    backgroundColor: "#10b981",
                    color: "#fff",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Accept
                </button>
                <button
                  onClick={() => handleReject(item.id)}
                  style={{
                    padding: "6px 12px",
                    backgroundColor: "#ef4444",
                    color: "#fff",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Reject
                </button>
              </div>
     }
  }
  return (
   <div style={{display:'flex'}}>
   <NavSlide/>
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1
        style={{
          marginBottom: "20px",
          fontSize: "24px",
          color: "#333",
          fontWeight: "bold",
        }}
      >
        Danh sách yêu cầu Owner
      </h1>
     
        {requestData && requestData.length > 0 ? (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {requestData.map((item: ToOwnerResDto) => (
            <li
              key={item.id}
              style={{
                backgroundColor: "#fff",
                padding: "15px",
                marginBottom: "10px",
                borderRadius: "8px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              {/* Thông tin bên trái */}
              <div>
                <p style={{ margin: "0 0 5px 0", fontWeight: "bold" }}>
                  CCCD: {item.cccdNumber ?? "Chưa có"}
                </p>
                <p style={{ margin: 0, color: "#666" }}>
                  Trạng thái:{" "}
                  <span
                    style={{
                      fontWeight: "bold",
                      color:
                        item.status === "PENDING"
                          ? "#f59e0b"
                          : item.status === "APPROVED"
                          ? "#10b981"
                          : "#ef4444",
                    }}
                  >
                    {item.status}
                  </span>
                </p>
                <p style={{ margin: 0, color: "#666" }}>
                  Check CCCD: {item.checkCccd ? "✅ Hợp lệ" : "❌ Không hợp lệ"}
                </p>
              </div>
           
              {/* Nút bấm bên phải */}
              {checkApprovePending(item)}
            </li>
          ))}
        </ul>
      ) : (
        <p>Không có yêu cầu nào.</p>
      )}
    </div>
    </div>
  );
}

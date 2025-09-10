// components/Footer.tsx
"use client";

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ background: "#f9f9f9", padding: "40px 60px" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
          gap: "40px",
        }}
      >
        {/* Cột 1: Logo + Thông tin công ty */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Image src="/logo.png" alt="logo" width={140} height={40} />
          </div>

          <p style={{ fontSize: "14px", marginTop: "12px", color: "#333" }}>
            <strong>Văn phòng Hồ Chí Minh</strong>
            <br />
            69 Đường B4, Phường An Lợi Đông,
            <br />
            TP. Thủ Đức, TP. Hồ Chí Minh
          </p>

          <p style={{ fontSize: "14px", marginTop: "12px", color: "#333" }}>
            <strong>Văn phòng Đà Nẵng</strong>
            <br />
            35 Thái Phiên, P. Phước Ninh, Q. Hải Châu, Đà Nẵng
          </p>

          <p style={{ fontSize: "14px", marginTop: "12px", color: "#333" }}>
            <strong>Văn phòng Hà Nội</strong>
            <br />
            Tầng 4, Tòa nhà Lancaster Luminaire,
            <br />
            Đường Láng, Q. Đống Đa, Hà Nội
          </p>

          <p style={{ fontSize: "14px", marginTop: "12px" }}>
            Email: <a href="mailto:cskh@bonboncar.vn">cskh@bonboncar.vn</a>
          </p>

          <Image
            src="/bo-cong-thuong.png"
            alt="Đã thông báo Bộ Công Thương"
            width={150}
            height={50}
          />
        </div>

        {/* Cột 2: Chính sách */}
        <div>
          <h4 style={{ fontWeight: 600, marginBottom: "12px" }}>Chính sách</h4>
          <ul style={{ listStyle: "none", padding: 0, fontSize: "14px", color: "#555" }}>
            <li>Điều kiện giao dịch chung</li>
            <li>Chính sách bảo vệ dữ liệu cá nhân</li>
            <li>Điều khoản sử dụng nền tảng</li>
            <li>Chính sách giao nhận xe</li>
            <li>Phương thức thanh toán</li>
          </ul>
        </div>

        {/* Cột 3: Địa điểm dịch vụ */}
        <div>
          <h4 style={{ fontWeight: 600, marginBottom: "12px" }}>Địa điểm dịch vụ</h4>
          <ul style={{ listStyle: "none", padding: 0, fontSize: "14px", color: "#555" }}>
            <li>Hồ Chí Minh</li>
            <li>Đà Nẵng</li>
            <li>Hà Nội</li>
            <li>Bình Dương</li>
          </ul>
        </div>

        {/* Cột 4: Ứng dụng + Mạng xã hội */}
        <div>
          <h4 style={{ fontWeight: 600, marginBottom: "12px" }}>Ứng dụng</h4>
          <button
            style={{
              background: "#35b999",
              color: "#fff",
              padding: "6px 12px",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            Tải ngay
          </button>

          <h4 style={{ fontWeight: 600, margin: "20px 0 12px" }}>Mạng xã hội</h4>
          <div style={{ display: "flex", gap: "10px" }}>
            <Link href="#"><Image src="/fb.png" alt="Facebook" width={24} height={24} /></Link>
            <Link href="#"><Image src="/yt.png" alt="YouTube" width={24} height={24} /></Link>
            <Link href="#"><Image src="/tiktok.png" alt="TikTok" width={24} height={24} /></Link>
            <Link href="#"><Image src="/ig.png" alt="Instagram" width={24} height={24} /></Link>
          </div>
        </div>

        {/* Cột 5: Hỗ trợ */}
        <div>
          <h4 style={{ fontWeight: 600, marginBottom: "12px" }}>Hỗ trợ</h4>
          <p style={{ fontSize: "14px", color: "#555" }}>Quy định dịch vụ</p>
          <p style={{ fontSize: "18px", color: "#35b999", fontWeight: 600 }}>1900 5335</p>
        </div>
      </div>
    </footer>
  );
}

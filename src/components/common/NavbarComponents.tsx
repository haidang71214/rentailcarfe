"use client";

import { useState } from "react";
import { Button } from "@heroui/button";
import Link from "next/link";
import Image from "next/image";
import { useModal } from "./ModalProvider";
import LoginForm from "./LoginForm";
import { useAuth } from "./Context/AuthContext";
import ChangeOwnerForm from "./ChangeOwnerForm";
import CreateNewCars from "./CreateNewCars";

export default function NavbarComponents() {
  const { openModal } = useModal();
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenLoginModal = () => {
    openModal({
      content: <LoginForm />,
    });
  };
  const handleToChangeOwner = ()=>{
    openModal({
      content: <ChangeOwnerForm/>
    })
  }
  const handleOpenToCreateNewCar = () => {
    openModal({
      content:<CreateNewCars/>
    })
  }
 // Định nghĩa type cho menu item
interface MenuItem {
  key: string;
  label: string;
  href: string;
  onClick?: () => void;
}

// Khai báo các menu có type rõ ràng
const admin_items: MenuItem[] = [
  { key: "approve-posts", label: "Duyệt bài cho thuê xe", href: "/admin/duyetbai" },
  { key: "approve-owner", label: "Xét duyệt yêu cầu chủ xe", href: "/admin/changeToOwner" },
  { key: "manage-users", label: "Quản lý người dùng", href: "/admin/user-manager" },
  { key: "logout", label: "Đăng xuất", href: "#", onClick: () => logout() },
];

const owner_items: MenuItem[] = [
  { key: "my-cars", label: "Xe của tôi", href: "/owner/mycars" },
  { key: "add-car", label: "Đăng xe mới", href: "#",onClick:()=>handleOpenToCreateNewCar() },
  { key: "logout", label: "Đăng xuất", href: "#", onClick: () => logout() },
];

const client_items: MenuItem[] = [
  { key: "my-bookings", label: "Đơn thuê của tôi", href: "/client/bookings" },
  { key:"request to change",label:"Yêu cầu cho đăng bài",href:"/client/requestToChange",onClick: () => handleToChangeOwner()},
  { key: "logout", label: "Đăng xuất", href: "#", onClick: () => logout() },
];

// Biến menu_items cũng phải khai báo type
let menu_items: MenuItem[] = [];

  let main_role = null;

  if (user?.roles?.some(r => r.name === "ADMIN")) {
    main_role = "ADMIN";
    menu_items = admin_items;
  } else if (user?.roles?.some(r => r.name === "OWNER")) {
    main_role = "OWNER";
    menu_items = owner_items;
  } else if (user?.roles?.some(r => r.name === "CLIENT")) {
    main_role = "CLIENT";
    menu_items = client_items;
  }
  return (
    <header
      style={{
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 40px",
        borderBottom: "1px solid #eee",
        backgroundColor: "#fff",
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <Image src="/logo.png" alt="logo" width={30} height={30} />
        <span style={{ fontWeight: 600, fontSize: "18px", color: "#35b999" }}>dedecar</span>
      </div>

      {/* Menu giữa */}
      <nav style={{ display: "flex", gap: "32px", fontSize: "14px", color: "#555" }}>
        <Link
        href="/kyguixe"
        style={{ textDecoration: "none", color: "black" }}
      >
        Ký gửi xe
      </Link>
      <Link
        href="/blog"
        style={{ textDecoration: "none", color: "black", marginLeft: "10px" }}
      >
        Blog
      </Link>
      </nav>

      {/* Bên phải */}
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
         {main_role && user ? (
          <div style={{ display: "flex", alignItems: "center", gap: "12px", position: "relative" }}>
            <div style={{ position: "relative" }}>
              {/* Avatar trigger */}
              <div
                onClick={() => setIsOpen(!isOpen)}
                style={{ cursor: "pointer", position: "relative" }}
              >
                <Image
                  src={user.imageUrl}
                  alt={user.username}
                  width={36}
                  height={36}
                  style={{ borderRadius: "50%", objectFit: "cover" }}
                />
                {isOpen && (
                  <div
                    style={{
                      zIndex: 1000,
                      position: "absolute",
                      top: "100%",
                      right: 0,
                      width: "300px",
                      borderRadius: "4px",
                      boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                      backgroundColor: "#fff",
                    }}
                  >
                    {menu_items.map((item) => (
                      <a
                        key={item.key}
                        href={item.href}
                        onClick={(e) => {
                          if (item.onClick) {
                            e.preventDefault();
                            item.onClick();
                          }
                        }}
                        style={{
                          display: "block",
                          padding: "8px 16px",
                          fontFamily: "Arial, sans-serif",
                          fontSize: "14px",
                          color: "#333",
                          textDecoration: "none",
                          transition: "background-color 0.2s",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.backgroundColor = "#f5f5f5")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.backgroundColor = "transparent")
                        }
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontWeight: 600, fontSize: "14px" }}>{user.username}</span>
              <span style={{ fontSize: "12px", color: "#999" }}>{main_role}</span>
            </div>
          </div>
        ) : (
          <Button
            onClick={handleOpenLoginModal}
            color="primary"
            style={{
              backgroundColor: "#fff",
              color: "black",
              border: "1px solid #ddd",
              borderRadius: "6px",
              padding: "6px 16px",
              fontSize: "14px",
            }}
          >
            Đăng nhập
          </Button>
        )}
      </div>
    </header>
  );
}
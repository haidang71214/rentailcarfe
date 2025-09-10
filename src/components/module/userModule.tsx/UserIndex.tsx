"use client";
import NavSlide from "@/components/common/Context/NavSlide";
import { useModal } from "@/components/common/ModalProvider";
import UpdateUserModal from "@/components/common/UpdateUserModal";
import { fetchDeleteUSer, fetchGetListUser } from "@/fetchApi";
import { UserInterface } from "@/Interface";
import React, { useEffect, useState } from "react";

export default function UserManager() {
  const [userdata, setUserdata] = useState<UserInterface[] | null>(null);
  const { openModal } = useModal();

  useEffect(() => {
    

    fetchData();
  }, []);
const fetchData = async () => {
      try {
        const response = await fetchGetListUser();
        setUserdata(response.results);
      } catch (error) {
        console.error(error);
      }
    };
  const updateUser = (id: string) => {
    openModal({
      content: <UpdateUserModal userId={id}  onUpdated={fetchData} />,
    });
  };

  const deleteUser = async (id: string) => {
    fetchDeleteUSer(id);
  };

  return (
    <div style={{ display: "flex" }}>
      <NavSlide />
      <div style={{ flex: 1, padding: "20px", fontFamily: "Arial, sans-serif" }}>
        <h1 style={{ marginBottom: "20px", fontSize: "24px", color: "#333" }}>
          User Management
        </h1>

        {userdata ? (
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {userdata.map((user) => (
              <li
                key={user.id}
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
                <div>
                  <p style={{ margin: "0 0 5px 0", fontWeight: "bold" }}>
                    {user.username}
                  </p>
                  <p style={{ margin: 0, color: "#666" }}>{user.email}</p>
                  <div style={{ marginTop: "5px", fontSize: "14px" }}>
                    {user.roles.map((role, index) => (
                      <span
                        key={index}
                        style={{
                          backgroundColor: "#e0e7ff",
                          color: "#1e3a8a",
                          padding: "3px 8px",
                          borderRadius: "12px",
                          marginRight: "5px",
                          display: "inline-block",
                        }}
                      >
                        {role.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    onClick={() => updateUser(user.id)}
                    style={{
                      padding: "6px 12px",
                      backgroundColor: "#3b82f6",
                      color: "#fff",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Update
                  </button>
                  <button
                    onClick={() => deleteUser(user.id)}
                    style={{
                      padding: "6px 12px",
                      backgroundColor: "#ef4444",
                      color: "#fff",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </div>
  );
}

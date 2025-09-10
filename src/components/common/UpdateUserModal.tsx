import { getDetailUser, fetchUpdateUser } from "@/fetchApi";
import { UserInterface } from "@/Interface";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

interface UpdateUserModalProps {
  userId: string;
   onUpdated?: () => void; 
}

export default function UpdateUserModal({ userId,onUpdated  }: UpdateUserModalProps) {
  const [userData, setUserData] = useState<UserInterface | null>(null);
  const [formData, setFormData] = useState<{
    username: string;
    password: string;
    avatar: string | File;
    email: string;
    roles: Set<string>;
  }>({
    username: "",
    password: "",
    avatar: "",
    email: "",
    roles: new Set<string>(),
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await getDetailUser(userId);
        setUserData(response.data.results);
        setFormData({
          username: response.data.results.username,
          password: "", // Leave empty or fetch if needed
          avatar: response.data.results.imageUrl,
          email: response.data.results.email,
          roles: new Set(response.data.results.roles.map((role: { name: string }) => role.name)),
        });
      } catch (error) {
        console.error("Lỗi lấy dữ liệu user:", error);
      }
    };

    if (userId) {
      fetchUser();
    }
  }, [userId]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({ ...prev, avatar: e.target.files![0] }));
    }
  };

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const data = new FormData();
  data.append("username", formData.username);
  data.append("password", formData.password);
  if (formData.avatar instanceof File) {
    data.append("avatar", formData.avatar);
  }
  data.append("email", formData.email);
  formData.roles.forEach(role => data.append("roles", role));

  // ✅ debug
  for (const [key, value] of data.entries()) {
    console.log(key, value);
  }

  try {
    const res = await fetchUpdateUser(userId, data);
    console.log("Response:", res);
    toast.success("User updated successfully");
     if (onUpdated) onUpdated()
  } catch (error) {
    console.error("Lỗi cập nhật user:", error);
  }
};


  return (
    <div style={{ 
      backgroundColor: '#ffffff', 
      padding: '1.5rem', 
      borderRadius: '0.5rem', 
      maxWidth: '400px', 
      margin: '0 auto', 
      fontFamily: 'Arial, sans-serif' 
    }}>
     <p style={{textAlign:'center'}}>Update user</p>
      {userData ? (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleInputChange}
            style={{ padding: '0.5rem', borderRadius: '0.25rem', border: '1px solid #e5e7eb' }}
            placeholder="Username"
          />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            style={{ padding: '0.5rem', borderRadius: '0.25rem', border: '1px solid #e5e7eb' }}
            placeholder="Password"
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            style={{ padding: '0.5rem', borderRadius: '0.25rem', border: '1px solid #e5e7eb' }}
            placeholder="Email"
          />
          <input
            type="file"
            name="avatar" // Match DTO field name
            onChange={handleFileChange}
            style={{ padding: '0.5rem', borderRadius: '0.25rem', border: '1px solid #e5e7eb' }}
          />
          <button
            type="submit"
            style={{ padding: '0.5rem', borderRadius: '0.25rem', backgroundColor: '#3b82f6', color: '#ffffff', border: 'none', cursor: 'pointer' }}
          >
            Update
          </button>
        </form>
      ) : (
        <p style={{ fontSize: '1rem', color: '#6b7280', textAlign: 'center', margin: 0 }}>
          Đang tải dữ liệu...
        </p>
      )}
    </div>
  );
}
"use client";

import { useState } from "react";
import { useModal } from "./ModalProvider";
import { fetchLoginApi } from "@/fetchApi";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { Card, CardHeader } from "@heroui/card";
import { useAuth } from "./Context/AuthContext";
import RegisterForm from "./RegisterForm";
import { toast } from "react-toastify";
import { AxiosErrorResponse } from "@/Interface";

// Define interfaces


export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { closeModal, openModal } = useModal();
  const { login } = useAuth();

  const handleOpenRegisterModal = () => {
    openModal({
      content: <RegisterForm />,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await fetchLoginApi({ email, password });

      if (response.code === 200) {
        console.log(response);
        const token = response.results.token;
        login(token);
        toast.success("Đăng nhập thành công");
        closeModal();
      } else if (response.code === 404) {
        toast.error(
          <div>
            <strong>Sai email hoặc mật khẩu</strong>
            <p>Vui lòng kiểm tra lại thông tin đăng nhập.</p>
          </div>,
          { position: "bottom-left", autoClose: 3000 }
        );
      } else {
        toast.error(
          <div>
            <strong>Lỗi không xác định</strong>
            <p>Mã lỗi: {response.code}</p>
          </div>,
          { position: "bottom-left", autoClose: 3000 }
        );
      }
    } catch (err) {
      console.error("Login Error:", err);
      if (err && typeof err === "object" && "response" in err) {
        const axiosError = err as AxiosErrorResponse;
        const { data } = axiosError.response;
        toast.error(
          <div>
            <strong>{data.message || "Có lỗi xảy ra"}</strong>
            <p>Trạng thái: {axiosError.response.status} - {data.message || "Không thể kết nối đến máy chủ"}</p>
          </div>,
          { position: "bottom-left", autoClose: 3000 }
        );
      } else {
        toast.error(
          <div>
            <strong>Có lỗi xảy ra khi đăng nhập</strong>
            <p>Vui lòng thử lại sau.</p>
          </div>,
          { position: "bottom-left", autoClose: 3000 }
        );
      }
    }
  };

  return (
    <div>
      <Card>
        <CardHeader>Đăng nhập</CardHeader>
        <form onSubmit={handleSubmit}>
          <div>
            <Input
              isRequired
              className="w-full border-0 focus:ring-0 focus:border-0"
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              style={{ height: "40px", marginBottom: "10px", border: "0px", width: "90%" }}
            />
            <Input
              style={{ height: "40px", border: "0px", width: "90%" }}
              type="password"
              placeholder="Nhập mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border-0 focus:ring-0 focus:border-0"
            />
          </div>
          <div style={{ textAlign: "center" }}>
            <Button
              style={{ margin: "20px", border: 20, borderRadius: 10 }}
              variant="flat"
              onPress={handleOpenRegisterModal}
              className="px-4 py-2"
            >
              Đăng kí
            </Button>
            <Button
              style={{ border: 20, borderRadius: "10px", color: "black" }}
              type="submit"
              color="primary"
              className="px-4 py-2"
            >
              Đăng nhập
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
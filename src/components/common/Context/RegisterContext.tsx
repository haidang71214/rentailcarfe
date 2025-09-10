"use client"
import { axiosInstance } from '@/fetchApi';
import React, { createContext, useContext, useState } from 'react';
import { toast } from 'react-toastify';

interface UserForm {
  username: string;
  email: string;
  password: string;
  avatar?: File | null;
}

interface RegisterContextType {
  userForm: UserForm;
  setUserForm: React.Dispatch<React.SetStateAction<UserForm>>;
  register: () => Promise<void>;
}

const RegisterContext = createContext<RegisterContextType | undefined>(undefined);

export const useRegister = () => {
  const context = useContext(RegisterContext);
  if (!context) throw new Error('useRegister must be used within a RegisterProvider');
  return context;
};

export const RegisterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userForm, setUserForm] = useState<UserForm>({
    username: '',
    email: '',
    password: '',
    avatar: null,
  });

  const register = async () => {
    try {
      // Kiểm tra các trường đầu vào
      if (!userForm.username || !userForm.email || !userForm.password) {
        toast.error('Vui lòng điền đầy đủ thông tin!');
        return;
      }
      console.log("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa");
      
      const formData = new FormData();
      formData.append('username', userForm.username);
      formData.append('email', userForm.email);
      formData.append('password', userForm.password);
      if (userForm.avatar) {
        formData.append('avatar', userForm.avatar);
      }

      console.log('FormData:', formData);

      // Gửi yêu cầu đăng ký
      const res = await axiosInstance.post('/users/register', formData);

      console.log('Register success:', res.data);
      toast.success('Đăng ký thành công!');
      
      // Reset form sau khi đăng ký thành công (tuỳ chọn)
      setUserForm({ username: '', email: '', password: '', avatar: null });
    } catch (error ) {
      console.error('Register error:', error);
      toast.error(`Đăng ký thất bại: 'Lỗi máy chủ'}`);
     
    }
  };

  return (
    <RegisterContext.Provider value={{ userForm, setUserForm, register }}>
      {children}
    </RegisterContext.Provider>
  );
};
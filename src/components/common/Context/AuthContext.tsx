'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { getUserDetail } from '@/fetchApi';
import { UserInterface } from '@/Interface';
import { ACCESS_TOKEN } from '@/enums/enums';
import { toast } from 'react-toastify';

interface AuthContextType {
  user: UserInterface | null;
  login: (token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserInterface | null>(null);

  // Khi reload page -> check token
  useEffect(() => {
    const token = localStorage.getItem(ACCESS_TOKEN);
    if (token) {
      fetchUserDetail();
    }
  }, []);

  const fetchUserDetail = async () => {
    try {
      const data = await getUserDetail();
      setUser(data);
    } catch (err) {
      console.error('Error fetching user:', err);
      setUser(null);
    }
  };

  const login = (token: string) => {
    localStorage.setItem(ACCESS_TOKEN, token);
    fetchUserDetail(); // lấy lại user detail sau login
  };

  const logout = () => {
    localStorage.removeItem(ACCESS_TOKEN);
    setUser(null);
    toast.success(
    "Đăng xuất thành công"
  )
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

// app/providers.tsx
"use client";
import { HeroUIProvider } from '@heroui/react';
import { ToastContainer } from 'react-toastify';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <HeroUIProvider>
      {children}
      
    <ToastContainer
  position="bottom-left"
  autoClose={3000}
  hideProgressBar={false}
  newestOnTop={false}
  closeOnClick
  rtl={false}
  pauseOnFocusLoss
  draggable
  pauseOnHover
  theme="light"
  style={{ zIndex: 1000 }} // Tăng z-index
/>
    </HeroUIProvider>
  );
}
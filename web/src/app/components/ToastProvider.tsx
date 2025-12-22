// components/ToastProvider.tsx
'use client';

import React, { createContext, useContext, useState } from 'react';

interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error';
  error?: any; // giữ lỗi gốc
}

interface ToastContextType {
  showToast: (msg: string, type: 'success' | 'error', error?: any) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

export const useToast = () => useContext(ToastContext)!;

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (message: string, type: 'success' | 'error', error?: any) => {
    const id = Date.now();

    // ---- LOG CHI TIẾT RA CONSOLE ----
    if (type === 'error') {
      console.group(`[Toast Error] ${message}`);
      if (error) {
        console.error(error);
        if (error?.code) console.error('Code:', error.code);
        if (error?.message) console.error('Message:', error.message);
        if (error?.data) console.error('Data:', error.data);
        if (error?.stack) console.error('Stack:', error.stack);
      }
      console.groupEnd();
    } else {
      console.log(`[Toast Success] ${message}`);
    }

    setToasts(prev => [...prev, { id, message, type, error }]);

    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <div className="fixed top-4 right-4 space-y-2 z-[9999]">
        {toasts.map(t => (
          <div
            key={t.id}
            className={`
              px-4 py-2 rounded-md shadow-lg text-white text-sm
              ${t.type === 'success' ? 'bg-green-600' : 'bg-red-600'}
            `}
          >
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

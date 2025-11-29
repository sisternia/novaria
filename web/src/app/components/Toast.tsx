// File: src/app/components/Toast.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';

type ToastProps = {
  message: string;
  type: 'success' | 'error';
  duration?: number;
  onClose?: () => void;
};

const Toast: React.FC<ToastProps> = ({ message, type, duration = 5000, onClose }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onClose && onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!visible) return null;

  return (
    <div className="fixed top-4 right-4 max-w-xs w-full z-50">
      <div className="flex items-start bg-black text-white p-4 rounded shadow-lg">
        <div className="mr-2 mt-0.5">
          {type === 'success' ? (
            <CheckIcon className="h-6 w-6 text-green-500" />
          ) : (
            <XMarkIcon className="h-6 w-6 text-red-500" />
          )}
        </div>
        <div className="flex-1 text-sm">{message}</div>
        <button onClick={() => { setVisible(false); onClose && onClose(); }} className="ml-2 text-white">
          ✕
        </button>
      </div>
    </div>
  );
};

export default Toast;

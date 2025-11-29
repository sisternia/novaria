// File: src/app/components/DropItemAccount.tsx
'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { UserCircleIcon } from '@heroicons/react/24/outline';

interface Props {
  isLoggedIn: boolean;
  username?: string;
  onLogout?: () => void;
  onOpenTransactions?: () => void;
}

const DropItemAccount: React.FC<Props> = ({
  isLoggedIn,
  username,
  onLogout,
  onOpenTransactions
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  const toggle = () => setOpen(!open);

  const handleClickOutside = (e: MouseEvent) => {
    if (ref.current && !ref.current.contains(e.target as Node)) {
      setOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <div onClick={toggle} className="cursor-pointer">
        <UserCircleIcon className="w-10 h-10 text-gray-400" />
      </div>

      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded shadow-lg flex flex-col z-50">
          {isLoggedIn ? (
            <>
              <div className="px-4 py-2 text-black font-semibold">
                {username}
              </div>

              <button
                onClick={() => {
                  onOpenTransactions?.();
                  setOpen(false);
                }}
                className="px-4 py-2 text-left hover:bg-gray-100"
              >
                Lịch sử giao dịch
              </button>

              <button
                onClick={() => {
                  onLogout?.();
                  setOpen(false);
                }}
                className="text-left px-4 py-2 hover:bg-gray-100 w-full"
              >
                Đăng xuất
              </button>
            </>
          ) : (
            <>
              <Link href="/pages/Login" className="px-4 py-2 hover:bg-gray-100">
                Đăng nhập
              </Link>
              <Link href="/pages/Register" className="px-4 py-2 hover:bg-gray-100">
                Đăng ký
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default DropItemAccount;

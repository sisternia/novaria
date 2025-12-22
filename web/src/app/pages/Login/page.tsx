// File: src/app/pages/Login/page.tsx
'use client';

import React, { useState } from 'react';
import LeftPanel from '../../components/LeftPanel';
import {
  EyeIcon,
  EyeSlashIcon,
  ArrowLeftIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import FloatingLabel from '../../components/FloatingLabel';
import Toast from '../../components/Toast';
import { firebaseService } from '../../services/firebase';

const Login: React.FC = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [values, setValues] = useState({ username: '', password: '' });
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  const labels = {
    username: 'Tên đăng nhập',
    password: 'Mật khẩu',
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    const username = values.username.trim();
    const password = values.password.trim();
  
    // ADMIN LOGIN (HARDCODE)
    if (username === 'admin' && password === '123456') {
      localStorage.setItem('admin', 'true');
  
      setToast({
        message: 'Đăng nhập admin thành công',
        type: 'success',
      });
  
      setTimeout(() => {
        router.push('/pages/Admin');
      }, 600);
      return;
    }
  
    // USER LOGIN (FIREBASE)
    const user = await firebaseService.getUserByUsername(username);
  
    if (!user || user.password !== password) {
      setToast({
        message: 'Sai tên đăng nhập hoặc mật khẩu',
        type: 'error',
      });
      return;
    }
  
    if (user.status !== 1) {
      setToast({
        message: 'Tài khoản chưa được xác minh email',
        type: 'error',
      });
      return;
    }
  
    localStorage.setItem(
      'user',
      JSON.stringify({
        id: user.id,
        username: user.username,
        email: user.email,
      })
    );
  
    setToast({ message: 'Đăng nhập thành công', type: 'success' });
  
    setTimeout(() => {
      router.push('/pages/HomePage');
    }, 600);
  };  

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <div className="w-full md:w-1/2">
        <LeftPanel />
      </div>

      <div className="flex flex-1 justify-center items-center p-8 bg-white md:w-1/2 relative">
        <ArrowLeftIcon
          className="w-6 h-6 absolute top-4 left-4 text-black cursor-pointer"
          onClick={() => router.push('/')}
        />

        <div className="w-full max-w-md text-center">
          <h2 className="text-3xl font-bold mb-6 text-black">Đăng nhập</h2>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <FloatingLabel
              id="username"
              name="username"
              value={values.username}
              onChange={handleChange}
            >
              {labels.username}
            </FloatingLabel>

            <FloatingLabel
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={values.password}
              onChange={handleChange}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-500"
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <EyeSlashIcon className="h-5 w-5" />
                  ) : (
                    <EyeIcon className="h-5 w-5" />
                  )}
                </button>
              }
            >
              {labels.password}
            </FloatingLabel>

            <div className="flex justify-start">
              <Link
                href="/pages/ForgotPassword"
                className="text-sm text-black hover:underline"
                tabIndex={-1}
              >
                Quên mật khẩu?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded font-semibold"
            >
              Đăng nhập
            </button>

            <div className="text-sm text-black text-center">
              Bạn chưa có tài khoản?{' '}
              <Link href="/pages/Register" className="underline">
                Đăng ký
              </Link>
            </div>
          </form>
        </div>
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default Login;

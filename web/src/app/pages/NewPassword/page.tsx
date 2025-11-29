'use client';

import React, { Suspense, useState } from 'react';
import LeftPanel from '../../components/LeftPanel';
import FloatingLabel from '../../components/FloatingLabel';
import { EyeIcon, EyeSlashIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Toast from '../../components/Toast';

function NewPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email') || '';

  const [values, setValues] = useState({ password: '', confirmPassword: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const labels = {
    password: 'Mật khẩu',
    confirmPassword: 'Xác nhận mật khẩu',
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!values.password.trim()) newErrors.password = 'Mật khẩu không được để trống';
    if (!values.confirmPassword.trim()) newErrors.confirmPassword = 'Xác nhận mật khẩu không được để trống';
    if (values.password && values.confirmPassword && values.password !== values.confirmPassword) {
      newErrors.confirmPassword = 'Mật khẩu xác nhận không khớp';
    }
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const success = true;
      if (success) {
        setToast({ message: 'Đổi mật khẩu thành công', type: 'success' });
        setTimeout(() => {
          router.push('/pages/Login');
        }, 500);
      } else {
        setToast({ message: 'Đổi mật khẩu thất bại', type: 'error' });
      }
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <div className="w-full md:w-1/2">
        <LeftPanel />
      </div>

      <div className="flex flex-1 justify-center items-center p-8 bg-white w-full md:w-1/2 relative">
        <ArrowLeftIcon
          className="w-6 h-6 absolute top-4 left-4 text-black cursor-pointer"
          onClick={() => router.push('/')}
        />

        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6 text-black">Nhập mật khẩu mới</h2>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <FloatingLabel
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={values.password}
              onChange={handleChange}
              error={errors.password}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-500"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                </button>
              }
            >
              {labels.password}
            </FloatingLabel>

            <FloatingLabel
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              value={values.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="text-gray-500"
                  tabIndex={-1}
                >
                  {showConfirmPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                </button>
              }
            >
              {labels.confirmPassword}
            </FloatingLabel>

            <div className="flex justify-start mb-2">
              <Link
                href={`/pages/Verify?mode=reset&email=${encodeURIComponent(email)}`}
                className="text-sm text-black hover:underline"
                tabIndex={-1}
              >
                Trở về
              </Link>
            </div>

            <button type="submit" className="w-full bg-black text-white py-3 rounded font-semibold">
              Xác nhận
            </button>
          </form>
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

export default function NewPassword() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <NewPasswordForm />
    </Suspense>
  );
}

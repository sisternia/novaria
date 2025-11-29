// File: src/app/pages/ForgotPassword/page.tsx
'use client';

import React, { useState } from 'react';
import LeftPanel from '../../components/LeftPanel';
import Link from 'next/link';
import { validateForm } from '../../utils/validator';
import FloatingLabel from '../../components/FloatingLabel';
import { useRouter } from 'next/navigation';
import Toast from '../../components/Toast';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';

const ForgotPassword: React.FC = () => {
  const router = useRouter();
  const [values, setValues] = useState({ email: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const labels = {
    email: 'Email',
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: value.trim() ? '' : prev[name] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(values, labels);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      const emailExists = true;
      if (emailExists) {
        setToast({ message: 'Mã xác thực đã được gửi tới Email', type: 'success' });
        setTimeout(() => {
          router.push(`/pages/Verify?mode=reset&email=${encodeURIComponent(values.email)}`);
        }, 500);
      } else {
        setToast({ message: 'Email không tồn tại', type: 'error' });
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
          <h2 className="text-3xl font-bold mb-6 text-black">Tạo mới mật khẩu</h2>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <FloatingLabel
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              error={errors.email}
            >
              {labels.email}
            </FloatingLabel>

            <div className="flex justify-start mb-2">
              <Link href="/pages/Login" className="text-sm text-black hover:underline" tabIndex={-1}>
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
};

export default ForgotPassword;

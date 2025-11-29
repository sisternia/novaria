// File: src/app/pages/Register/page.tsx
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import LeftPanel from '../../components/LeftPanel';
import Link from 'next/link';
import { EyeIcon, EyeSlashIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';
import { validateForm } from '../../utils/validator';
import FloatingLabel from '../../components/FloatingLabel';
import Toast from '../../components/Toast';
import { firebaseService } from '../../services/firebase';
import { generateOTP } from '../../services/otp';
import { sendVerifyEmail } from '../../services/email';

const Register: React.FC = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [values, setValues] = useState({
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const labels = {
    username: 'Tên đăng nhập',
    email: 'Email',
    phone: 'Số điện thoại',
    password: 'Mật khẩu',
    confirmPassword: 'Xác nhận mật khẩu',
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: value.trim() ? '' : prev[name] }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateForm(values, labels);

    if (values.password && values.confirmPassword && values.password !== values.confirmPassword) {
      validationErrors.confirmPassword = 'Mật khẩu xác nhận không khớp';
    }

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      try {
        const user = {
          username: values.username,
          email: values.email,
          phone: values.phone,
          password: values.password,
          status: 0,
          createdAt: Date.now(),
        };

        const userId = await firebaseService.createUser(user);

        const otp = generateOTP();
        await firebaseService.saveVerifyCode(userId!, otp);
        await sendVerifyEmail(values.email, otp);

        setToast({ message: 'Đăng ký thành công. Mã xác minh đã được gửi.', type: 'success' });

        setTimeout(() => {
          router.push(`/pages/Verify?mode=register&email=${values.email}&id=${userId}`);
        }, 800);
      } catch (error) {
        console.error(error);
        setToast({ message: 'Đăng ký thất bại', type: 'error' });
      }
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <div className="w-full md:w-1/2"><LeftPanel /></div>

      <div className="flex flex-1 justify-center items-center p-8 bg-white w-full md:w-1/2 relative">
        <ArrowLeftIcon className="w-6 h-6 absolute top-4 left-4 text-black cursor-pointer" onClick={() => router.push('/')} />

        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6 text-black">Đăng ký</h2>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {(['username', 'email', 'phone'] as const).map((field) => (
              <FloatingLabel
                key={field}
                id={field}
                name={field}
                type={field === 'email' ? 'email' : field === 'phone' ? 'tel' : 'text'}
                value={values[field]}
                onChange={handleChange}
                error={errors[field]}
              >
                {labels[field]}
              </FloatingLabel>
            ))}

            <FloatingLabel
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={values.password}
              onChange={handleChange}
              error={errors.password}
              rightIcon={
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-gray-500" tabIndex={-1}>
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
                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="text-gray-500" tabIndex={-1}>
                  {showConfirmPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                </button>
              }
            >
              {labels.confirmPassword}
            </FloatingLabel>

            <button type="submit" className="w-full bg-black text-white py-3 rounded font-semibold">
              Đăng ký
            </button>

            <div className="text-sm text-black text-center">
              Bạn đã có tài khoản? <Link href="/pages/Login" className="underline">Đăng nhập</Link>
            </div>
          </form>
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default Register;

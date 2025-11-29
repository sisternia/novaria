// File: src\app\pages\Verify\page.tsx
'use client';

import React, { useRef, useState, Suspense } from 'react';
import LeftPanel from '../../components/LeftPanel';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import Toast from '../../components/Toast';
import { firebaseService } from '../../services/firebase';

function VerifyForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const userId = searchParams.get('id') || '';
  const email = searchParams.get('email') || '';

  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
  const [codes, setCodes] = useState<string[]>(Array(6).fill(''));
  const [error, setError] = useState<string>('');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    const newCodes = [...codes];
    newCodes[index] = value;
    setCodes(newCodes);
    setError('');
    if (value && index < 5) inputsRef.current[index + 1]?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !codes[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async () => {
    const inputCode = codes.join('');

    if (inputCode.length !== 6) {
      setError('Mã gồm 6 số');
      return;
    }

    const stored = await firebaseService.getVerifyCode(userId);

    if (!stored || stored.code !== inputCode) {
      setError('Mã không hợp lệ');
      return;
    }

    await firebaseService.setUserVerified(userId);

    setToast({ message: 'Xác thực thành công', type: 'success' });

    setTimeout(() => {
      router.push('/pages/Login');
    }, 700);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <div className="w-full md:w-1/2"><LeftPanel /></div>

      <div className="flex flex-1 justify-center items-center p-8 bg-white w-full md:w-1/2 relative">
        <ArrowLeftIcon className="w-6 h-6 absolute top-4 left-4 text-black cursor-pointer" onClick={() => router.push('/')} />

        <div className="w-full max-w-md text-center">
          <h2 className="text-3xl font-bold mb-6 text-black">Xác minh tài khoản</h2>

          <div className="flex justify-between mb-1">
            {Array.from({ length: 6 }).map((_, i) => (
              <input
                key={i}
                type="text"
                maxLength={1}
                ref={(el) => { inputsRef.current[i] = el; }}
                value={codes[i]}
                onChange={(e) => handleChange(e, i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                className="w-12 h-12 text-center border rounded text-black text-xl border-gray-300 focus:border-black focus:outline-none"
              />
            ))}
          </div>

          <p className="mt-1 h-4 text-sm text-red-500">{error}</p>

          <button className="w-full bg-black text-white py-3 rounded font-semibold mt-4" onClick={handleSubmit}>
            Xác nhận
          </button>
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

export default function Verify() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <VerifyForm />
    </Suspense>
  );
}

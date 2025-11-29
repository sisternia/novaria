// File: src/app/components/FloatingLabel.tsx
'use client';

import React from 'react';

interface FloatingLabelProps {
  id: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  placeholder?: string;
  className?: string;
  children: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const FloatingLabel: React.FC<FloatingLabelProps> = ({
  id,
  name,
  type = 'text',
  value,
  onChange,
  error,
  children,
  className = '',
  rightIcon,
  ...props
}) => {
  return (
    <div className={`w-full relative ${className}`}>
      <div className="relative z-0 w-full mb-1 group">
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder=" "
          aria-invalid={!!error}
          className={`block py-3 px-3 w-full text-black bg-transparent border ${
            error ? 'border-red-500' : 'border-gray-300 focus:border-black'
          } rounded appearance-none focus:outline-none focus:ring-0 peer ${
            rightIcon ? 'pr-10' : ''
          }`}
          {...props}
        />
        <label
          htmlFor={id}
          className="absolute text-gray-500 duration-300 transform -translate-y-3 scale-75 top-3 left-3 origin-[0]
            peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0
            peer-focus:scale-75 peer-focus:-translate-y-3 cursor-text"
        >
          {children}
        </label>
        {rightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {rightIcon}
          </div>
        )}
      </div>
      <p className="mt-1 h-2 text-sm text-red-500">{error || ' '}</p>
    </div>
  );
};

export default FloatingLabel;

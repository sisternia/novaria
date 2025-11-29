// File: src/app/components/LeftPanel.tsx
'use client';

import React from 'react';

const LeftPanel: React.FC = () => {
  return (
    <div className="h-full w-full flex flex-col justify-center items-center bg-black text-white p-8">
      <h1 className="text-5xl font-bold mb-4">Novaria</h1>
      <p className="text-lg text-center">Khám phá thế giới qua từng trang truyện</p>
    </div>
  );
};

export default LeftPanel;

// File: src/app/pages/HomePage/page.tsx
'use client';

import dynamic from 'next/dynamic';
import React, { useState } from 'react';

const Navbar = dynamic(() => import('../../components/Navbar'), { ssr: false });
const Carousel = dynamic(() => import('../../components/Carousel'), { ssr: false });
const NewBooks = dynamic(() => import('../../components/NewItem'), { ssr: false });
const TrendBook = dynamic(() => import('../../components/TrendItem'), { ssr: false });

const HomePage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<'Manga' | 'Light Novel' | 'Manhua' | 'Manhwa'>('Manga');

  // FIX: dùng ảnh cố định snapshot → KHÔNG RANDOM
  const items = Array.from({ length: 15 }).map((_, index) => ({
    id: index,
    image: `https://picsum.photos/id/${100 + index}/200/250`,
    title: `${selectedCategory} số ${index + 1}`,
    chapters: 50 + index,
    views: 1000 + index * 20,
    follows: 200 + index * 10,
  }));

  const newItems = Array.from({ length: 12 }).map((_, index) => ({
    id: index,
    image: `https://picsum.photos/id/${200 + index}/200/250`,
    title: `${selectedCategory} ${index + 1}`,
    chapters: 10 + index,
    views: 500 + index * 15,
    follows: 100 + index * 5,
  }));

  const trendItems = Array.from({ length: 10 }).map((_, index) => ({
    id: index,
    image: `https://picsum.photos/id/${300 + index}/80/100`,
    title: `${selectedCategory} ${index + 1}`,
    chapters: 20 + index,
    views: 2000 + index * 30,
    follows: 400 + index * 15,
  }));

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-[calc(200px*6+20px*6)] w-full mx-auto px-4 flex items-center justify-between mt-4">
        <h2 className="text-xl font-bold text-gray-800">Nổi bật</h2>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value as any)}
          className="px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-white text-gray-800"
        >
          <option value="Manga">Manga</option>
          <option value="Light Novel">Light Novel</option>
          <option value="Manhua">Manhua</option>
          <option value="Manhwa">Manhwa</option>
        </select>
      </div>

      <Carousel
        items={items}
        cardClassName="w-[200px] h-[370px]"
        imageClassName="h-[250px]"
      />

      <div className="max-w-[calc(200px*6+20px*6)] w-full mx-auto px-4 mt-8 grid grid-cols-1 xl:grid-cols-4 gap-6">
        <div className="xl:col-span-3">
          <NewBooks books={newItems} />
        </div>

        <div className="xl:col-span-1">
          <TrendBook books={trendItems} />
        </div>
      </div>
    </div>
  );
};

export default HomePage;

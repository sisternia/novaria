// File: src/app/components/Carousel.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import CardBook from './CardItem';

interface Book {
  id: number;
  image: string;
  title: string;
  chapters: number;
  views: number;
  follows: number;
}

interface CarouselProps {
  items: Book[];
  cardClassName?: string; // chỉnh size thẻ bên ngoài
  imageClassName?: string; // chỉnh size ảnh bên ngoài
}

const Carousel: React.FC<CarouselProps> = ({ items, cardClassName, imageClassName }) => {
  const [visibleItems, setVisibleItems] = useState(6);
  const [currentIndex, setCurrentIndex] = useState(0);

  const updateVisibleItems = () => {
    const width = window.innerWidth;
    if (width >= 1345) setVisibleItems(6);
    else if (width >= 1079) setVisibleItems(5);
    else if (width >= 813) setVisibleItems(4);
    else if (width >= 547) setVisibleItems(3);
    else setVisibleItems(2);
  };

  useEffect(() => {
    updateVisibleItems();
    window.addEventListener('resize', updateVisibleItems);
    return () => window.removeEventListener('resize', updateVisibleItems);
  }, []);

  const totalPages = items.length - visibleItems + 1;
  const cardWidth = 200;
  const gap = 16;
  const offset = currentIndex * (cardWidth + gap);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev < totalPages - 1 ? prev + 1 : 0));
    }, 3000);
    return () => clearInterval(interval);
  }, [totalPages]);

  return (
    <div className="flex flex-col justify-center items-center px-4 py-6">
      <div className="overflow-hidden w-full max-w-[calc(200px*6+16px*5)]">
        <motion.div
        className="flex space-x-4"
        animate={{ x: -offset }}
        transition={{ type: 'spring', stiffness: 80, damping: 20 }}
        >
        {items.map(item => (
            <CardBook
            key={item.id}
            image={item.image}
            title={item.title}
            chapters={item.chapters}
            views={item.views}
            follows={item.follows}
            className="w-[200px] h-[370px]"
            imageClassName="h-[300px]"
            showChapter={true}  // Hiển thị Chương
            />
        ))}
        </motion.div>
      </div>

      <div className="flex space-x-2 mt-4">
        {Array.from({ length: totalPages }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-colors ${currentIndex === index ? 'bg-black' : 'bg-gray-400'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;

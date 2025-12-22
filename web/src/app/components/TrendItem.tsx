// File: src/app/components/TrendBook.tsx
import React, { useState } from 'react';
import CardBook from './CardItem';

interface Book {
  id: number;
  image: string;
  title: string;
  chapters: number;
  views: number;
  follows: number;
}

interface TrendBookProps {
  books: Book[];
}

const TrendBook: React.FC<TrendBookProps> = ({ books }) => {
  const [activeTab, setActiveTab] = useState<'Ngày' | 'Tuần' | 'Tháng' | 'Năm'>('Ngày');

  return (
    <div className="bg-white p-4 rounded-lg shadow flex flex-col h-full">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Xu hướng</h2>

      {/* Tabs */}
      <div className="flex justify-between mb-4 text-sm font-medium">
        {['Ngày', 'Tuần', 'Tháng', 'Năm'].map(label => (
          <button
            key={label}
            onClick={() => setActiveTab(label as any)}
            className={`px-3 py-1 rounded-md flex-1 text-center mx-1 transition-colors duration-200
              ${
                activeTab === label
                  ? 'bg-black text-white'
                  : 'bg-white text-black border border-gray-300 hover:bg-gray-100'
              }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Danh sách truyện */}
      <div className="space-y-4 flex-1 overflow-y-auto">
        {books.map((item, idx) => (
          <div
            key={item.id}
            className="flex items-start space-x-3"
          >
            {/* Số thứ tự căn giữa theo chiều dọc */}
            <div className="flex items-center justify-center w-6 h-24 shrink-0">
              <span className="font-bold">{idx + 1}</span>
            </div>

            {/* CardBook dạng ngang */}
            <CardBook
              image={item.image}
              title={item.title}
              chapters={item.chapters}
              views={item.views}
              follows={item.follows}
              comicId={item.id} // Added comicId
              className="flex-1"
              imageClassName="w-18 h-26 object-cover rounded-md"
              showChapter={true}
              horizontal
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendBook;

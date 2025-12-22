// File: src/app/components/NewBooks.tsx
'use client';

import dynamic from 'next/dynamic';
const CardBook = dynamic(() => import('./CardItem'), { ssr: false });

interface Book {
  id: number;
  image: string;
  title: string;
  chapters: number;
  views: number;
  follows: number;
}

export default function NewBooks({ books }: { books: Book[] }) {
  return (
    <div>
      <h2 className="text-xl font-bold text-gray-800 mb-4">Mới cập nhật</h2>

      <div className="grid gap-2 grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {books.map((item) => (
          <CardBook
            key={item.id}
            comicId={item.id} // Added comicId property
            image={item.image}
            title={item.title}
            chapters={item.chapters}
            views={item.views}
            follows={item.follows}
            className="w-full h-auto"
            imageClassName="aspect-[3/4] w-full object-cover"
            showChapter
          />
        ))}
      </div>
    </div>
  );
}

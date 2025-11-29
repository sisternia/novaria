// File: src/app/components/NewBooks.tsx
import React from 'react';
import CardBook from './CardItem';

interface Book {
  id: number;
  image: string;
  title: string;
  chapters: number;
  views: number;
  follows: number;
}

interface NewBooksProps {
  books: Book[];
}

const NewBooks: React.FC<NewBooksProps> = ({ books }) => {
  return (
    <div>
      <h2 className="text-xl font-bold text-gray-800 mb-4">Mới cập nhật</h2>
      <div
        className="
          grid gap-2
          grid-cols-2
          sm:grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
        "
      >
        {books.map(item => (
          <CardBook
            key={item.id}
            image={item.image}
            title={item.title}
            chapters={item.chapters}
            views={item.views}
            follows={item.follows}
            className="w-full h-auto"
            imageClassName="aspect-[3/4] w-full object-cover"
            showChapter={true}
          />
        ))}
      </div>
    </div>
  );
};

export default NewBooks;



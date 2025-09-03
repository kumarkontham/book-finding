import React from "react";

export default function BookCard({ book }) {
  const cover = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : "https://via.placeholder.com/180x260?text=No+Cover";

  const authors = book.author_name ? book.author_name.join(", ") : "Unknown author";
  const year = book.first_publish_year || "N/A";
  const olLink = book.key
    ? `https://openlibrary.org${book.key}`
    : `https://openlibrary.org/search?q=${encodeURIComponent(book.title)}`;

  return (
    <a
      href={olLink}
      target="_blank"
      rel="noreferrer"
      className="block bg-white rounded-xl p-3 shadow hover:shadow-lg transition"
    >
      <div className="w-full h-64 overflow-hidden rounded-md mb-3">
        <img src={cover} alt={book.title} className="w-full h-full object-cover" />
      </div>
      <h2 className="font-semibold text-lg">{book.title}</h2>
      <p className="text-sm text-gray-600">{authors}</p>
      <p className="text-sm text-gray-500 mt-1">First published: {year}</p>
    </a>
  );
}

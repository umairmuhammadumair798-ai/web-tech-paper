import BookCard from './BookCard.jsx';

export default function BookList({ books, ...actions }) {
  if (books.length === 0) return <p className="status">No books to show.</p>;

  return (
    <div className="grid">
      {books.map((book) => (
        <BookCard key={book._id} book={book} {...actions} />
      ))}
    </div>
  );
}

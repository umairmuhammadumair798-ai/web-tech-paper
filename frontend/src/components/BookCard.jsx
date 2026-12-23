export default function BookCard({ book, onToggle, onEdit, onDelete }) {
  return (
    <article className="card">
      <span className={book.isAvailable ? 'badge in' : 'badge out'}>
        {book.isAvailable ? 'Available' : 'Issued'}
      </span>
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p className="muted">
        {book.genre} · {book.publishedYear}
      </p>
      <div className="actions">
        <button className="primary" onClick={() => onToggle(book)}>
          {book.isAvailable ? 'Issue' : 'Return'}
        </button>
        <button onClick={() => onEdit(book)}>Edit</button>
        <button className="danger" onClick={() => onDelete(book)}>
          Delete
        </button>
      </div>
    </article>
  );
}

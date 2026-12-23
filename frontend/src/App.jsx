import { useEffect, useState } from 'react';
import * as api from './api.js';
import Header from './components/Header.jsx';
import BookForm from './components/BookForm.jsx';
import FilterBar from './components/FilterBar.jsx';
import BookList from './components/BookList.jsx';

export default function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingBook, setEditingBook] = useState(null);
  const [genre, setGenre] = useState('All');
  const [search, setSearch] = useState('');

  async function loadBooks() {
    setLoading(true);
    setError('');
    try {
      setBooks(await api.getBooks());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Load the books once, when the page opens.
  useEffect(() => {
    loadBooks();
  }, []);

  // Returns true on success, so the form knows whether to clear itself.
  async function saveBook(values) {
    setError('');
    try {
      if (editingBook) {
        const updated = await api.updateBook(editingBook._id, values);
        setBooks((list) => list.map((b) => (b._id === updated._id ? updated : b)));
        setEditingBook(null);
      } else {
        const created = await api.createBook(values);
        setBooks((list) => [created, ...list]);
      }
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function toggleAvailability(book) {
    setError('');
    try {
      const updated = await api.updateBook(book._id, { isAvailable: !book.isAvailable });
      setBooks((list) => list.map((b) => (b._id === updated._id ? updated : b)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function removeBook(book) {
    if (!window.confirm(`Delete "${book.title}"?`)) return;
    setError('');
    try {
      await api.deleteBook(book._id);
      setBooks((list) => list.filter((b) => b._id !== book._id));
      if (editingBook?._id === book._id) setEditingBook(null);
    } catch (err) {
      setError(err.message);
    }
  }

  const genres = [...new Set(books.map((b) => b.genre))].sort();
  // If the last book of the chosen genre is gone, show all books again.
  const activeGenre = genres.includes(genre) ? genre : 'All';
  const term = search.trim().toLowerCase();
  const visibleBooks = books.filter(
    (b) =>
      (activeGenre === 'All' || b.genre === activeGenre) &&
      (b.title.toLowerCase().includes(term) || b.author.toLowerCase().includes(term))
  );

  return (
    <>
      <Header total={books.length} available={books.filter((b) => b.isAvailable).length} />
      <main className="layout">
        <BookForm
          key={editingBook?._id || 'new'}
          book={editingBook}
          onSave={saveBook}
          onCancel={() => setEditingBook(null)}
        />
        <section>
          <FilterBar
            genres={genres}
            genre={activeGenre}
            onGenreChange={setGenre}
            search={search}
            onSearchChange={setSearch}
          />
          {error && (
            <div className="alert" role="alert">
              <span>{error}</span>
              <button onClick={loadBooks}>Reload</button>
            </div>
          )}
          {loading ? (
            <p className="status">Loading...</p>
          ) : (
            <BookList
              books={visibleBooks}
              onToggle={toggleAvailability}
              onEdit={setEditingBook}
              onDelete={removeBook}
            />
          )}
        </section>
      </main>
    </>
  );
}

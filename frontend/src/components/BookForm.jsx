import { useState } from 'react';

const empty = { title: '', author: '', genre: '', publishedYear: '' };

function validate(values) {
  const errors = {};
  const currentYear = new Date().getFullYear();
  const year = Number(values.publishedYear);

  if (!values.title.trim()) errors.title = 'Title is required';
  if (!values.author.trim()) errors.author = 'Author is required';
  if (!values.genre.trim()) errors.genre = 'Genre is required';
  if (!Number.isInteger(year) || year < 1000 || year > currentYear) {
    errors.publishedYear = `Enter a year from 1000 to ${currentYear}`;
  }
  return errors;
}

const fields = [
  ['title', 'Title'],
  ['author', 'Author'],
  ['genre', 'Genre'],
  ['publishedYear', 'Published year'],
];

// Used for both adding and editing. "book" is null when adding.
export default function BookForm({ book, onSave, onCancel }) {
  const [values, setValues] = useState(
    book
      ? {
          title: book.title,
          author: book.author,
          genre: book.genre,
          publishedYear: String(book.publishedYear),
        }
      : empty
  );
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setSaving(true);
    const saved = await onSave({ ...values, publishedYear: Number(values.publishedYear) });
    setSaving(false);
    if (saved && !book) setValues(empty);
  }

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h2>{book ? 'Edit book' : 'Add a book'}</h2>
      {fields.map(([name, label]) => (
        <label key={name}>
          {label}
          <input
            type={name === 'publishedYear' ? 'number' : 'text'}
            value={values[name]}
            onChange={(e) => setValues({ ...values, [name]: e.target.value })}
          />
          {errors[name] && <small className="error">{errors[name]}</small>}
        </label>
      ))}
      <button className="primary" disabled={saving}>
        {saving ? 'Saving...' : book ? 'Save changes' : 'Add book'}
      </button>
      {book && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}

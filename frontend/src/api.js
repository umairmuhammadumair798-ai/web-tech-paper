// All communication with the backend is in this file.
const BASE_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/books`;

async function request(path = '', options = {}) {
  let response;
  try {
    response = await fetch(BASE_URL + path, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    throw new Error('Cannot reach the server. Check your connection and try again.');
  }

  const data = await response.json().catch(() => null);
  if (!response.ok || data === null) {
    throw new Error(data?.message || 'The request failed. Please try again.');
  }
  return data;
}

export const getBooks = () => request();
export const createBook = (book) =>
  request('', { method: 'POST', body: JSON.stringify(book) });
export const updateBook = (id, changes) =>
  request(`/${id}`, { method: 'PATCH', body: JSON.stringify(changes) });
export const deleteBook = (id) => request(`/${id}`, { method: 'DELETE' });

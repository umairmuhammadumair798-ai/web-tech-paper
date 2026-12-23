import { Router } from 'express';
import mongoose from 'mongoose';
import Book from '../models/Book.js';
import { validateBook } from '../validate.js';

const router = Router();

const notFound = (res) => res.status(404).json({ message: 'Book not found' });

function serverError(res, error) {
  console.error(error);
  res.status(500).json({ message: 'Something went wrong on the server' });
}

// An id that is not a valid MongoDB id cannot exist, so answer 404.
router.param('id', (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) return notFound(res);
  next();
});

// GET /api/books - all books, newest first
router.get('/', async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (error) {
    serverError(res, error);
  }
});

// GET /api/books/:id - one book
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return notFound(res);
    res.json(book);
  } catch (error) {
    serverError(res, error);
  }
});

// POST /api/books - create
router.post('/', async (req, res) => {
  const { data, errors } = validateBook(req.body);
  if (errors.length) return res.status(400).json({ message: errors.join(', ') });

  try {
    const book = await Book.create(data);
    res.status(201).json(book);
  } catch (error) {
    serverError(res, error);
  }
});

// PUT replaces all fields, PATCH changes only the fields sent
async function updateBook(req, res) {
  const { data, errors } = validateBook(req.body, req.method === 'PATCH');
  if (errors.length) return res.status(400).json({ message: errors.join(', ') });

  try {
    const book = await Book.findByIdAndUpdate(req.params.id, data, {
      returnDocument: 'after',
      runValidators: true,
    });
    if (!book) return notFound(res);
    res.json(book);
  } catch (error) {
    serverError(res, error);
  }
}

router.put('/:id', updateBook);
router.patch('/:id', updateBook);

// DELETE /api/books/:id
router.delete('/:id', async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return notFound(res);
    res.json({ message: 'Book deleted' });
  } catch (error) {
    serverError(res, error);
  }
});

export default router;

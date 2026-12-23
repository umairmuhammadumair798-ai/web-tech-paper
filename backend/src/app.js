import express from 'express';
import cors from 'cors';
import bookRoutes from './routes/books.js';

const app = express();

// Only the frontend addresses listed in CLIENT_URL may call the API from a browser.
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((url) => url.trim().replace(/\/$/, ''));

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.get('/', (req, res) => res.json({ message: 'Library Book Manager API is running' }));
app.use('/api/books', bookRoutes);

// Unknown addresses
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

// Errors raised before a route runs, such as badly formed JSON
app.use((error, req, res, next) => {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Request body is not valid JSON' });
  }
  console.error(error);
  res.status(error.status || 500).json({ message: 'Something went wrong on the server' });
});

export default app;

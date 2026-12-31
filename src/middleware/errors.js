import { HttpError } from '../lib/HttpError.js';

export const notFound = (req, res) => {
  res.status(404).json({ error: 'Route not found' });
};

// Express recognises an error handler by its four arguments.
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: err.message, details: err.details });
  }

  // Errors from express.json(), such as malformed JSON or a body that is too large.
  if (err.type && err.status < 500) {
    return res.status(err.status).json({ error: 'Invalid request body' });
  }

  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
};

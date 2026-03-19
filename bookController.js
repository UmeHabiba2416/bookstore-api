const { validationResult } = require('express-validator');
const Book = require('../models/Book');

// ─── Helper ───────────────────────────────────────────────────────────────────
const sendError = (res, statusCode, message, details = null) => {
  const payload = { success: false, message };
  if (details) payload.errors = details;
  return res.status(statusCode).json(payload);
};

// ─── CREATE ───────────────────────────────────────────────────────────────────
// POST /api/books
const createBook = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return sendError(res, 400, 'Validation failed', errors.array());
  }

  try {
    const book = await Book.create(req.body);
    return res.status(201).json({ success: true, data: book });
  } catch (err) {
    if (err.code === 11000) {
      return sendError(res, 409, `A book with ISBN "${req.body.isbn}" already exists.`);
    }
    return sendError(res, 500, 'Server error while creating book.', err.message);
  }
};

// ─── READ ALL ─────────────────────────────────────────────────────────────────
// GET /api/books
const getAllBooks = async (req, res) => {
  try {
    const {
      author,
      minPrice,
      maxPrice,
      page = 1,
      limit = 10,
      sort = '-createdAt',
    } = req.query;

    const filter = {};
    if (author) filter.author = { $regex: author, $options: 'i' };
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [books, total] = await Promise.all([
      Book.find(filter).sort(sort).skip(skip).limit(Number(limit)),
      Book.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      count: books.length,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      data: books,
    });
  } catch (err) {
    return sendError(res, 500, 'Server error while fetching books.', err.message);
  }
};

// ─── READ ONE ─────────────────────────────────────────────────────────────────
// GET /api/books/:id
const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return sendError(res, 404, `No book found with id: ${req.params.id}`);
    }
    return res.status(200).json({ success: true, data: book });
  } catch (err) {
    if (err.name === 'CastError') {
      return sendError(res, 400, `Invalid ID format: "${req.params.id}"`);
    }
    return sendError(res, 500, 'Server error while fetching book.', err.message);
  }
};

// ─── UPDATE ───────────────────────────────────────────────────────────────────
// PUT /api/books/:id
const updateBook = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return sendError(res, 400, 'Validation failed', errors.array());
  }

  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!book) {
      return sendError(res, 404, `No book found with id: ${req.params.id}`);
    }
    return res.status(200).json({ success: true, data: book });
  } catch (err) {
    if (err.name === 'CastError') {
      return sendError(res, 400, `Invalid ID format: "${req.params.id}"`);
    }
    if (err.code === 11000) {
      return sendError(res, 409, `A book with ISBN "${req.body.isbn}" already exists.`);
    }
    return sendError(res, 500, 'Server error while updating book.', err.message);
  }
};

// ─── DELETE ───────────────────────────────────────────────────────────────────
// DELETE /api/books/:id
const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) {
      return sendError(res, 404, `No book found with id: ${req.params.id}`);
    }
    return res.status(200).json({
      success: true,
      message: `Book "${book.title}" deleted successfully.`,
      data: book,
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return sendError(res, 400, `Invalid ID format: "${req.params.id}"`);
    }
    return sendError(res, 500, 'Server error while deleting book.', err.message);
  }
};

module.exports = {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
};

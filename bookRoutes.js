const express = require('express');
const { body } = require('express-validator');
const router = express.Router();

const {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
} = require('../controllers/bookController');

// ─── Validation Rules ─────────────────────────────────────────────────────────

const createValidation = [
  body('title')
    .notEmpty().withMessage('Title is required')
    .isString().withMessage('Title must be a string')
    .trim(),

  body('author')
    .notEmpty().withMessage('Author is required')
    .isString().withMessage('Author must be a string')
    .trim(),

  body('price')
    .notEmpty().withMessage('Price is required')
    .isFloat({ min: 0 }).withMessage('Price must be a non-negative number'),

  body('isbn')
    .notEmpty().withMessage('ISBN is required')
    .isString().withMessage('ISBN must be a string')
    .trim(),

  body('publishedDate')
    .optional()
    .isISO8601().withMessage('publishedDate must be a valid date e.g. 2024-06-01'),
];

const updateValidation = [
  body('title')
    .optional()
    .isString().withMessage('Title must be a string')
    .notEmpty().withMessage('Title cannot be blank')
    .trim(),

  body('author')
    .optional()
    .isString().withMessage('Author must be a string')
    .notEmpty().withMessage('Author cannot be blank')
    .trim(),

  body('price')
    .optional()
    .isFloat({ min: 0 }).withMessage('Price must be a non-negative number'),

  body('isbn')
    .optional()
    .isString().withMessage('ISBN must be a string')
    .notEmpty().withMessage('ISBN cannot be blank')
    .trim(),

  body('publishedDate')
    .optional()
    .isISO8601().withMessage('publishedDate must be a valid date e.g. 2024-06-01'),
];

// ─── Routes ───────────────────────────────────────────────────────────────────

// GET /api/books  |  POST /api/books
router
  .route('/')
  .get(getAllBooks)
  .post(createValidation, createBook);

// GET /api/books/:id  |  PUT /api/books/:id  |  DELETE /api/books/:id
router
  .route('/:id')
  .get(getBookById)
  .put(updateValidation, updateBook)
  .delete(deleteBook);

module.exports = router;

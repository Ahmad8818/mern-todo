const { body, param, query } = require('express-validator');
const { PRIORITIES, STATUSES } = require('../constants');

exports.createTodo = [
  body('title').isString().trim().isLength({ min: 1, max: 200 }),
  body('description').optional().isString().isLength({ max: 2000 }),
  body('priority').optional().isIn(PRIORITIES),
  body('status').optional().isIn(STATUSES),
  body('image').optional().isString(),
  body('imagePublicId').optional().isString(),
];

exports.updateTodo = [
  param('id').isMongoId(),
  body('title').optional().isString().trim().isLength({ min: 1, max: 200 }),
  body('description').optional().isString().isLength({ max: 2000 }),
  body('priority').optional().isIn(PRIORITIES),
  body('status').optional().isIn(STATUSES),
  body('image').optional().isString(),
  body('imagePublicId').optional().isString(),
];

exports.idParam = [param('id').isMongoId()];

exports.listTodos = [
  query('page').optional().isInt({ min: 1 }).toInt(),
  query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
  query('status').optional().isIn(STATUSES),
  query('priority').optional().isIn(PRIORITIES),
  query('search').optional().isString().trim(),
  query('sort').optional().isString(),
];

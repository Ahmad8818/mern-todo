const asyncHandler = require('../middlewares/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const service = require('../services/todoService');

exports.list = asyncHandler(async (req, res) => {
  const result = await service.list(req.query);
  res.json(new ApiResponse(200, result.items, 'Todos fetched', {
    total: result.total,
    page: result.page,
    limit: result.limit,
    totalPages: result.totalPages,
  }));
});

exports.getOne = asyncHandler(async (req, res) => {
  const todo = await service.getById(req.params.id);
  res.json(new ApiResponse(200, todo, 'Todo fetched'));
});

exports.create = asyncHandler(async (req, res) => {
  const todo = await service.create(req.body);
  res.status(201).json(new ApiResponse(201, todo, 'Todo created'));
});

exports.update = asyncHandler(async (req, res) => {
  const todo = await service.update(req.params.id, req.body, { partial: false });
  res.json(new ApiResponse(200, todo, 'Todo updated'));
});

exports.patch = asyncHandler(async (req, res) => {
  const todo = await service.update(req.params.id, req.body, { partial: true });
  res.json(new ApiResponse(200, todo, 'Todo updated'));
});

exports.remove = asyncHandler(async (req, res) => {
  const result = await service.remove(req.params.id);
  res.json(new ApiResponse(200, result, 'Todo deleted'));
});

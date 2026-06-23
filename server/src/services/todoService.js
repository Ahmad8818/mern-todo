const Todo = require('../models/Todo');
const ApiError = require('../utils/ApiError');
const { destroy } = require('./cloudinaryService');
const { DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE } = require('../constants');

async function list({ search, status, priority, sort = '-createdAt', page = 1, limit = DEFAULT_PAGE_SIZE }) {
  const q = {};
  if (status) q.status = status;
  if (priority) q.priority = priority;
  if (search) {
    q.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  }
  const lim = Math.min(Number(limit) || DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE);
  const skip = (Math.max(Number(page), 1) - 1) * lim;
  const [items, total] = await Promise.all([
    Todo.find(q).sort(sort).skip(skip).limit(lim).lean(),
    Todo.countDocuments(q),
  ]);
  return { items, total, page: Number(page), limit: lim, totalPages: Math.ceil(total / lim) };
}

async function getById(id) {
  const t = await Todo.findById(id).lean();
  if (!t) throw new ApiError(404, 'Todo not found');
  return t;
}

async function create(data) {
  return Todo.create(data);
}

async function update(id, data, { partial = false } = {}) {
  const todo = await Todo.findById(id);
  if (!todo) throw new ApiError(404, 'Todo not found');

  // Auto-cleanup old image if image is being replaced
  if (data.imagePublicId && todo.imagePublicId && data.imagePublicId !== todo.imagePublicId) {
    destroy(todo.imagePublicId).catch(() => {});
  }

  if (partial) {
    Object.assign(todo, data);
  } else {
    todo.title = data.title ?? todo.title;
    todo.description = data.description ?? '';
    todo.priority = data.priority ?? 'medium';
    todo.status = data.status ?? 'pending';
    todo.image = data.image ?? '';
    todo.imagePublicId = data.imagePublicId ?? '';
  }
  await todo.save();
  return todo.toObject();
}

async function remove(id) {
  const todo = await Todo.findById(id);
  if (!todo) throw new ApiError(404, 'Todo not found');
  if (todo.imagePublicId) destroy(todo.imagePublicId).catch(() => {});
  await todo.deleteOne();
  return { id };
}

async function stats() {
  const [total, completed, pending] = await Promise.all([
    Todo.countDocuments({}),
    Todo.countDocuments({ status: 'completed' }),
    Todo.countDocuments({ status: 'pending' }),
  ]);
  return { total, completed, pending };
}

module.exports = { list, getById, create, update, remove, stats };

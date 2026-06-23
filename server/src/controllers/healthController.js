const asyncHandler = require('../middlewares/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const { getDbStatus, pingDb } = require('../config/db');
const { getCloudinaryStatus, verifyCloudinary } = require('../config/cloudinary');
const service = require('../services/todoService');

const startTime = Date.now();

exports.health = asyncHandler(async (_req, res) => {
  const t0 = Date.now();
  const [dbPing, cloud, todoStats] = await Promise.all([
    pingDb(),
    verifyCloudinary(),
    service.stats().catch(() => ({ total: 0, completed: 0, pending: 0 })),
  ]);
  const dbStatus = getDbStatus();
  const cloudStatus = getCloudinaryStatus();

  const payload = {
    server: { status: 'up', uptimeSec: Math.floor((Date.now() - startTime) / 1000) },
    api: { status: 'up', responseTimeMs: Date.now() - t0 },
    environment: {
      node: process.version,
      env: process.env.NODE_ENV || 'development',
      port: process.env.PORT || 5000,
    },
    mongodb: {
      status: dbPing && dbStatus.connected ? 'up' : 'down',
      host: dbStatus.host,
      database: dbStatus.name,
      readyState: dbStatus.state,
    },
    cloudinary: {
      status: cloudStatus.configured && cloud.ok ? 'up' : 'down',
      configured: cloudStatus.configured,
      message: cloudStatus.message,
    },
    todos: todoStats,
    timestamp: new Date().toISOString(),
  };
  const overall =
    payload.mongodb.status === 'up' && payload.cloudinary.status === 'up' ? 'healthy' : 'degraded';
  res.status(overall === 'healthy' ? 200 : 503).json(
    new ApiResponse(overall === 'healthy' ? 200 : 503, payload, overall)
  );
});

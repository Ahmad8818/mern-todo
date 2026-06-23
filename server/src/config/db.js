const mongoose = require('mongoose');
const logger = require('../utils/logger');

let isConnected = false;

async function connectDB() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is missing');
  mongoose.set('strictQuery', true);
  const conn = await mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10000,
  });
  isConnected = true;
  logger.info(`✅ MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
  mongoose.connection.on('disconnected', () => {
    isConnected = false;
    logger.warn('MongoDB disconnected');
  });
  mongoose.connection.on('reconnected', () => {
    isConnected = true;
    logger.info('MongoDB reconnected');
  });
  return conn;
}

function getDbStatus() {
  const state = mongoose.connection.readyState;
  // 0 disconnected, 1 connected, 2 connecting, 3 disconnecting
  return {
    connected: state === 1 && isConnected,
    state,
    host: mongoose.connection.host || null,
    name: mongoose.connection.name || null,
  };
}

async function pingDb() {
  if (mongoose.connection.readyState !== 1) return false;
  try {
    await mongoose.connection.db.admin().ping();
    return true;
  } catch {
    return false;
  }
}

module.exports = connectDB;
module.exports.getDbStatus = getDbStatus;
module.exports.pingDb = pingDb;

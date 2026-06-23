const cloudinary = require('cloudinary').v2;
const logger = require('../utils/logger');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

let lastStatus = { ok: false, message: 'not checked' };

async function verifyCloudinary() {
  try {
    const res = await cloudinary.api.ping();
    lastStatus = { ok: res.status === 'ok', message: res.status };
    logger.info(`✅ Cloudinary reachable (${res.status})`);
  } catch (err) {
    lastStatus = { ok: false, message: err.message };
    logger.warn(`⚠️  Cloudinary unreachable: ${err.message}`);
  }
  return lastStatus;
}

function getCloudinaryStatus() {
  return {
    configured: Boolean(
      process.env.CLOUDINARY_CLOUD_NAME &&
        process.env.CLOUDINARY_API_KEY &&
        process.env.CLOUDINARY_API_SECRET
    ),
    ...lastStatus,
  };
}

module.exports = cloudinary;
module.exports.verifyCloudinary = verifyCloudinary;
module.exports.getCloudinaryStatus = getCloudinaryStatus;

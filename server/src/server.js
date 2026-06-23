require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const { verifyCloudinary } = require('./config/cloudinary');
const logger = require('./utils/logger');

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await connectDB();
    await verifyCloudinary();
    app.listen(PORT, () => {
      logger.info(`🚀 Server ready on http://localhost:${PORT}`);
    });
  } catch (err) {
    logger.error('Fatal startup error', err);
    process.exit(1);
  }
})();

process.on('unhandledRejection', (err) => {
  logger.error('Unhandled rejection', err);
});

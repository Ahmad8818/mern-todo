const router = require('express').Router();
router.use('/health', require('./healthRoutes'));
router.use('/todos', require('./todoRoutes'));
router.use('/upload', require('./uploadRoutes'));
module.exports = router;

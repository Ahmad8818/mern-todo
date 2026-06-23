const router = require('express').Router();
const c = require('../controllers/uploadController');
const upload = require('../middlewares/upload');

router.post('/', upload.single('image'), c.upload);
router.delete('/:publicId', c.remove);

module.exports = router;

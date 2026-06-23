const router = require('express').Router();
const c = require('../controllers/todoController');
const v = require('../validators/todoValidator');
const validate = require('../middlewares/validate');

router.get('/', v.listTodos, validate, c.list);
router.post('/', v.createTodo, validate, c.create);
router.get('/:id', v.idParam, validate, c.getOne);
router.put('/:id', v.updateTodo, validate, c.update);
router.patch('/:id', v.updateTodo, validate, c.patch);
router.delete('/:id', v.idParam, validate, c.remove);

module.exports = router;

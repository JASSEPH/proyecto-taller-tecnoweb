const express = require('express');
const router = express.Router();
const {index, show, update, destroy } = require('../controllers/rolcontroller');
const { create } = require('../models/rol');
const verifyToken = require('../middleware/verifyToken');
const checkRole = require('../middleware/chekRoles');

router.use(verifyToken);

router.get('/', index);
router.get('/:id', show);
router.post('/', checkRole(['admin','usuario']), create);
router.put('/:id', checkRole(['admin',]),update);
router.delete('/', checkRole(['admin',]),destroy);

module.exports = router;


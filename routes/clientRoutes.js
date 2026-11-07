const express = require('express');
const router = express.Router();
const clientService = require('../services/clientService');

router.get('/', clientService.getAll);
router.get('/:id', clientService.getById);
router.post('/', clientService.create);
router.put('/:id', clientService.update);
router.delete('/:id', clientService.delete);

module.exports = router;

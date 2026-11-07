const express = require('express');
const router = express.Router();
const productService = require('../services/productService');

router.get('/', productService.getAll);
router.get('/:id', productService.getById);
router.post('/', productService.create);
router.put('/:id', productService.update);
router.delete('/:id', productService.delete);

module.exports = router;

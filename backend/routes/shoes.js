const express = require('express');
const router = express.Router();
const shoesController = require('../controllers/shoesController');

router.get('/', shoesController.getShoes);
router.post('/', shoesController.createShoe);
router.delete('/:id', shoesController.removeShoe);

module.exports = router;
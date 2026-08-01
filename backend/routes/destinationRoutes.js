const express = require('express');
const destinationController = require('../controllers/destinationController');

const router = express.Router();

router.get('/', destinationController.getAll);
router.get('/:id', destinationController.getById);

module.exports = router;

const express = require('express');
const { requireFields } = require('../middleware/validateRequest');
const notifyController = require('../controllers/notifyController');

const router = express.Router();

router.post('/summary', requireFields(['subject', 'text']), notifyController.sendSummary);

module.exports = router;

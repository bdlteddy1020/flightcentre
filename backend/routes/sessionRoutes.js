const express = require('express');
const sessionMiddleware = require('../middleware/sessionMiddleware');
const sessionController = require('../controllers/sessionController');

const router = express.Router();

router.post('/', sessionController.createSession);
router.patch('/:sessionId/end', sessionMiddleware, sessionController.endSession);

module.exports = router;

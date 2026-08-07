const express = require('express');
const sessionMiddleware = require('../middleware/sessionMiddleware');
const { requireFields } = require('../middleware/validateRequest');
const sessionController = require('../controllers/sessionController');

const router = express.Router();

router.post('/', sessionController.createSession);
router.patch('/:sessionId/end', sessionMiddleware, sessionController.endSession);
router.post(
  '/:sessionId/interactions',
  sessionMiddleware,
  requireFields(['type']),
  sessionController.recordInteraction,
);

module.exports = router;

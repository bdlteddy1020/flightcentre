const express = require('express');
const sessionMiddleware = require('../middleware/sessionMiddleware');
const { requireFields } = require('../middleware/validateRequest');
const chatbotController = require('../controllers/chatbotController');

const router = express.Router();

router.post('/message', requireFields(['sessionId', 'message']), sessionMiddleware, chatbotController.postMessage);
router.get('/history/:sessionId', sessionMiddleware, chatbotController.getHistory);
router.delete('/history/:sessionId', sessionMiddleware, chatbotController.clearHistory);

module.exports = router;

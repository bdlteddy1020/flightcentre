const express = require('express');
const sessionRoutes = require('./sessionRoutes');
const chatbotRoutes = require('./chatbotRoutes');
const destinationRoutes = require('./destinationRoutes');

const router = express.Router();

router.use('/sessions', sessionRoutes);
router.use('/chatbot', chatbotRoutes);
router.use('/destinations', destinationRoutes);

module.exports = router;

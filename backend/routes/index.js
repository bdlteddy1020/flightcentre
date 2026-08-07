const express = require('express');
const sessionRoutes = require('./sessionRoutes');
const chatbotRoutes = require('./chatbotRoutes');
const destinationRoutes = require('./destinationRoutes');
const notifyRoutes = require('./notifyRoutes');

const router = express.Router();

router.use('/sessions', sessionRoutes);
router.use('/chatbot', chatbotRoutes);
router.use('/destinations', destinationRoutes);
router.use('/notify', notifyRoutes);

module.exports = router;

const mailService = require('../services/mailService');
const logger = require('../utils/logger');

const sendSummary = async (req, res) => {
  const { subject, text } = req.body;
  try {
    await mailService.sendSummaryEmail({ subject, text });
    res.json({ message: 'sent' });
  } catch (error) {
    if (error.code === 'EMAIL_NOT_CONFIGURED') {
      return res.status(503).json({ error: error.message });
    }
    logger.error('Failed to send summary email:', error.message);
    res.status(502).json({ error: 'Failed to send email' });
  }
};

module.exports = { sendSummary };

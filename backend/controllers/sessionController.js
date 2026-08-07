const sessionStore = require('../store/sessionStore');
const { generateId } = require('../utils/idGenerator');
const sessionSummaryService = require('../services/sessionSummaryService');

const createSession = (req, res) => {
  const id = generateId();
  const session = sessionStore.create(id);
  res.status(201).json({ sessionId: session.id });
};

// Builds a consultant handoff summary, then deletes the session ("next customer").
// If the customer chose to speak to a consultant, req.body.contact carries their captured PII.
const endSession = (req, res) => {
  const { contact } = req.body || {};
  if (contact) {
    req.session.contact = contact;
  }
  const summary = sessionSummaryService.buildSummary(req.session);
  sessionStore.clearAll(req.session.id);
  res.json({ message: 'session ended', summary });
};

const recordInteraction = (req, res) => {
  const { type, category, destinationId } = req.body;
  const { id } = req.session;

  switch (type) {
    case 'category_click':
      sessionStore.recordCategoryClick(id, category);
      break;
    case 'destination_view':
      sessionStore.recordDestinationView(id, destinationId);
      break;
    case 'wheel_spin':
      sessionStore.recordWheelSpin(id, destinationId, category);
      break;
    default:
      return res.status(400).json({ error: `Unknown interaction type: ${type}` });
  }

  res.status(204).end();
};

module.exports = { createSession, endSession, recordInteraction };

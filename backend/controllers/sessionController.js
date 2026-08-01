const sessionStore = require('../store/sessionStore');
const { generateId } = require('../utils/idGenerator');

const createSession = (req, res) => {
  const id = generateId();
  const session = sessionStore.create(id);
  res.status(201).json({ sessionId: session.id });
};

// Full reset: deletes the session ("next customer").
const endSession = (req, res) => {
  sessionStore.clearAll(req.session.id);
  res.json({ message: 'session ended' });
};

module.exports = { createSession, endSession };

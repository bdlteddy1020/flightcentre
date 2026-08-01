const sessionStore = require('../store/sessionStore');

// Loads the session referenced by req.params.sessionId or req.body.sessionId onto req.session.
module.exports = (req, res, next) => {
  const sessionId = req.params.sessionId || req.body.sessionId;
  if (!sessionId) {
    return res.status(400).json({ error: 'sessionId is required' });
  }
  const session = sessionStore.get(sessionId);
  if (!session) {
    return res.status(404).json({ error: 'session not found or expired' });
  }
  req.session = session;
  next();
};

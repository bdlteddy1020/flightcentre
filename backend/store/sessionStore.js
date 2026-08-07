const { createSession } = require('../models/Session');

const IDLE_TIMEOUT_MS = 30 * 60 * 1000; // 30 min
const SWEEP_INTERVAL_MS = 5 * 60 * 1000; // 5 min

const sessions = new Map();

const create = (id) => {
  const session = createSession(id);
  sessions.set(id, session);
  return session;
};

const get = (id) => sessions.get(id);

const touch = (id) => {
  const session = sessions.get(id);
  if (session) session.lastActiveAt = Date.now();
  return session;
};

const appendTurn = (id, turn) => {
  const session = sessions.get(id);
  if (!session) return undefined;
  session.history.push({ ...turn, ts: Date.now() });
  session.lastActiveAt = Date.now();
  return session;
};

const setSelectedDestination = (id, destinationId) => {
  const session = sessions.get(id);
  if (!session) return undefined;
  session.selectedDestinationId = destinationId;
  return session;
};

const recordCategoryClick = (id, category) => {
  const session = sessions.get(id);
  if (!session) return undefined;
  session.categoryClicks.push({ category, ts: Date.now() });
  session.lastActiveAt = Date.now();
  return session;
};

const recordDestinationView = (id, destinationId) => {
  const session = sessions.get(id);
  if (!session) return undefined;
  session.destinationsViewed.push({ destinationId, ts: Date.now() });
  session.lastActiveAt = Date.now();
  return session;
};

const recordWheelSpin = (id, destinationId, category) => {
  const session = sessions.get(id);
  if (!session) return undefined;
  session.wheelSpins.push({ destinationId, category, ts: Date.now() });
  session.lastActiveAt = Date.now();
  return session;
};

// Light reset: wipes chat history only, keeps selectedDestinationId (and the session itself).
const clearHistory = (id) => {
  const session = sessions.get(id);
  if (!session) return undefined;
  session.history = [];
  session.lastActiveAt = Date.now();
  return session;
};

// Full reset: deletes the session entirely.
const clearAll = (id) => sessions.delete(id);

const sweepIdleSessions = () => {
  const now = Date.now();
  for (const [id, session] of sessions.entries()) {
    if (now - session.lastActiveAt > IDLE_TIMEOUT_MS) {
      sessions.delete(id);
    }
  }
};

const sweepTimer = setInterval(sweepIdleSessions, SWEEP_INTERVAL_MS);
sweepTimer.unref();

module.exports = {
  create,
  get,
  touch,
  appendTurn,
  setSelectedDestination,
  recordCategoryClick,
  recordDestinationView,
  recordWheelSpin,
  clearHistory,
  clearAll,
  sweepIdleSessions,
};

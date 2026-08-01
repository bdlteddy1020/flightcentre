const createSession = (id) => ({
  id,
  createdAt: Date.now(),
  lastActiveAt: Date.now(),
  history: [], // { role: 'user'|'assistant', text, followUpText?, isFallback?, matchedDestinationId?, ts }
  selectedDestinationId: null,
});

module.exports = { createSession };

const createSession = (id) => ({
  id,
  createdAt: Date.now(),
  lastActiveAt: Date.now(),
  history: [], // { role: 'user'|'assistant', text, followUpText?, isFallback?, matchedDestinationId?, ts }
  selectedDestinationId: null,
  categoryClicks: [], // { category, ts }
  destinationsViewed: [], // { destinationId, ts }
  wheelSpins: [], // { destinationId, category, ts }
  contact: null, // { name, phone, email, message, isExistingMember } if captured before ending
});

module.exports = { createSession };

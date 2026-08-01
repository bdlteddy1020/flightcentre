const RECENT_HISTORY_LIMIT = 10;

// Assembles the context ruleEngine (and, later, llmClient) needs: recent turns +
// whichever destination is currently "in view" for this session.
const build = (session) => ({
  recentHistory: session.history.slice(-RECENT_HISTORY_LIMIT),
  selectedDestinationId: session.selectedDestinationId,
});

module.exports = { build };

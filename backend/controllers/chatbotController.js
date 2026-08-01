const sessionStore = require('../store/sessionStore');
const chatbotService = require('../services/chatbotService');

const postMessage = (req, res) => {
  const { message } = req.body;
  const session = req.session;

  sessionStore.appendTurn(session.id, { role: 'user', text: message });

  const reply = chatbotService.handleMessage(session, message);

  if (reply.matchedDestinationId) {
    sessionStore.setSelectedDestination(session.id, reply.matchedDestinationId);
  }

  sessionStore.appendTurn(session.id, {
    role: 'assistant',
    text: reply.mainText,
    followUpText: reply.followUpText,
    isFallback: reply.isFallback,
    matchedDestinationId: reply.matchedDestinationId,
  });

  res.json(reply);
};

const getHistory = (req, res) => {
  res.json({ history: req.session.history });
};

// Light reset: clears chat history only, keeps selectedDestinationId / map state.
const clearHistory = (req, res) => {
  sessionStore.clearHistory(req.session.id);
  res.json({ message: 'history cleared' });
};

module.exports = { postMessage, getHistory, clearHistory };

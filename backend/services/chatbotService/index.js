const contextManager = require('./contextManager');
const ruleEngine = require('./ruleEngine');
const followUpGenerator = require('./followUpGenerator');
const fallbackMessages = require('./fallbackMessages');
const logger = require('../../utils/logger');

// Orchestrates one chatbot turn. Rule engine is the whole answer for this pass —
// llmClient.js slots in below the "no rule match" branch once the OpenAI sprint starts.
const handleMessage = (session, messageText) => {
  try {
    const context = contextManager.build(session);
    const result = ruleEngine.match(messageText, context);

    if (result) {
      return {
        mainText: result.mainText,
        followUpText: followUpGenerator.getFollowUp(result.intent),
        isFallback: false,
        matchedDestinationId: result.matchedDestinationId,
      };
    }

    return {
      mainText: fallbackMessages.getFallback(),
      followUpText: followUpGenerator.getFollowUp('fallback'),
      isFallback: true,
      matchedDestinationId: context.selectedDestinationId || null,
    };
  } catch (err) {
    logger.error('chatbotService.handleMessage failed', err);
    return {
      mainText: fallbackMessages.getFallback(),
      followUpText: '',
      isFallback: true,
      matchedDestinationId: null,
    };
  }
};

module.exports = { handleMessage };

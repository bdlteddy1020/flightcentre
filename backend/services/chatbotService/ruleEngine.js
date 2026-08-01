const Destination = require('../../models/Destination');

const INTENT_KEYWORDS = {
  price: ['price', 'cost', 'how much', 'budget'],
  season: ['season', 'when', 'weather', 'best time'],
  list: ['what destinations', 'list destinations', 'where can i go', 'options'],
  summary: ['tell me about', 'what is', 'describe', 'info', 'about'],
};

const normalize = (text) => text.toLowerCase().replace(/[^\w\s]/g, ' ').trim();

const detectIntent = (normalized) => {
  for (const intent of ['list', 'price', 'season', 'summary']) {
    if (INTENT_KEYWORDS[intent].some((kw) => normalized.includes(kw))) return intent;
  }
  return null;
};

const listReply = () => {
  const names = Destination.getAll().map((d) => d.name).join(', ');
  return `We have ${names} on offer right now. Which one would you like to know more about?`;
};

const destinationReply = (destination, intent) => {
  if (intent === 'price') return `${destination.name} is ${destination.priceIndicative}.`;
  if (intent === 'season') return `The best time to visit ${destination.name} is ${destination.bestSeason}.`;
  return `${destination.summary} Highlights: ${destination.highlights.join(', ')}.`;
};

// Returns { mainText, intent, matchedDestinationId } on a match, or null (caller falls back).
const match = (text, context) => {
  const normalized = normalize(text);
  const intent = detectIntent(normalized);

  if (intent === 'list') {
    return { mainText: listReply(), intent: 'list', matchedDestinationId: context.selectedDestinationId || null };
  }

  let destination = Destination.findByNameOrAlias(normalized);
  if (!destination && intent && context.selectedDestinationId) {
    destination = Destination.getById(context.selectedDestinationId);
  }

  if (destination) {
    return {
      mainText: destinationReply(destination, intent || 'summary'),
      intent: intent || 'summary',
      matchedDestinationId: destination.id,
    };
  }

  if (intent) {
    // Recognized intent, but no destination named or in context — ask which one.
    return { mainText: `${listReply()}`, intent: 'clarify', matchedDestinationId: null };
  }

  return null;
};

module.exports = { match };

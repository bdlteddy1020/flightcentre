const FOLLOW_UPS = {
  price: 'Want to know the best time of year to go?',
  season: 'Want to know indicative pricing?',
  summary: 'Want to know pricing or the best time to visit?',
  list: 'Want more detail on any of these? Just ask!',
  clarify: '',
  fallback: 'You can ask about Bali, Phuket, or Fiji — pricing, best time to visit, or a quick overview.',
};

const getFollowUp = (intent) => FOLLOW_UPS[intent] ?? FOLLOW_UPS.summary;

module.exports = { getFollowUp };

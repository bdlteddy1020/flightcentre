const Destination = require('../models/Destination');

const resolveName = (destinationId) => {
  const destination = Destination.getById(destinationId);
  return destination ? `${destination.name}, ${destination.country}` : destinationId;
};

const bump = (counts, category) => {
  if (!category) return;
  counts[category] = (counts[category] || 0) + 1;
};

const buildTopCategories = (session) => {
  const counts = {};
  session.categoryClicks.forEach((click) => bump(counts, click.category));
  session.destinationsViewed.forEach((view) => {
    bump(counts, Destination.getById(view.destinationId)?.category);
  });
  session.wheelSpins.forEach((spin) => bump(counts, spin.category));

  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([category, count]) => ({ category, count }));
};

const buildChatHighlights = (session) => {
  const highlights = [];
  session.history.forEach((turn, index) => {
    if (turn.role !== 'user') return;
    const reply = session.history[index + 1];
    highlights.push({
      question: turn.text,
      answer: reply?.text ?? null,
      isFallback: reply?.isFallback ?? false,
      matchedDestinationId: reply?.matchedDestinationId ?? null,
      ts: turn.ts,
    });
  });
  return highlights;
};

const computeIntentLevel = (session) => {
  let score = 0;
  score += session.destinationsViewed.length * 2;
  score += session.wheelSpins.length;
  score += session.categoryClicks.length;
  score += session.history.filter((turn) => turn.role === 'user').length * 2;
  if (session.contact) score += 5;

  if (score >= 12) return 'High intent';
  if (score >= 5) return 'Medium intent';
  return 'Low intent';
};

const buildSummary = (session) => ({
  sessionId: session.id,
  startedAt: session.createdAt,
  endedAt: Date.now(),
  durationMs: Date.now() - session.createdAt,
  topCategories: buildTopCategories(session),
  destinationsViewed: session.destinationsViewed.map((view) => ({
    destinationId: view.destinationId,
    name: resolveName(view.destinationId),
    ts: view.ts,
  })),
  wheelSpins: session.wheelSpins.map((spin) => ({
    destinationId: spin.destinationId,
    name: resolveName(spin.destinationId),
    category: spin.category,
    ts: spin.ts,
  })),
  chatHighlights: buildChatHighlights(session),
  selectedDestinationId: session.selectedDestinationId,
  contact: session.contact,
  intentLevel: computeIntentLevel(session),
});

module.exports = { buildSummary };

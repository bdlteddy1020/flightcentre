const formatDuration = (durationMs) => {
  const minutes = Math.round(durationMs / 60000);
  if (minutes < 1) return 'under a minute';
  return `${minutes} min`;
};

// "06:42" style mm:ss, for the summary panel's stat tile.
const formatDurationClock = (durationMs) => {
  const totalSeconds = Math.max(0, Math.round(durationMs / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

const formatSummaryAsText = (summary) => {
  const lines = [];
  lines.push('Flight Centre — Session Summary');
  lines.push(`Session ID: ${summary.sessionId}`);
  lines.push(`Duration: ${formatDuration(summary.durationMs)}`);
  if (summary.intentLevel) lines.push(`Intent: ${summary.intentLevel}`);
  lines.push('');

  if (summary.contact) {
    lines.push('Contact:');
    lines.push(`- Name: ${summary.contact.name || 'Not provided'}`);
    lines.push(`- Phone: ${summary.contact.phone || 'Not provided'}`);
    if (summary.contact.email) lines.push(`- Email: ${summary.contact.email}`);
    if (summary.contact.message) lines.push(`- Message: ${summary.contact.message}`);
    lines.push(`- Existing Flight Centre member: ${summary.contact.isExistingMember ? 'Yes' : 'No'}`);
    lines.push('');
  }

  lines.push('Top Interests:');
  if (summary.topCategories.length === 0) {
    lines.push('- No category signal captured this session.');
  } else {
    summary.topCategories.forEach((c, i) => {
      lines.push(`${i + 1}. ${c.category} (${c.count})`);
    });
  }
  lines.push('');

  lines.push('Destinations Viewed:');
  if (summary.destinationsViewed.length === 0) {
    lines.push('- None');
  } else {
    summary.destinationsViewed.forEach((d) => lines.push(`- ${d.name}`));
  }
  lines.push('');

  lines.push('Wheel Spins:');
  if (summary.wheelSpins.length === 0) {
    lines.push('- None');
  } else {
    summary.wheelSpins.forEach((s) => lines.push(`- ${s.name} (${s.category})`));
  }
  lines.push('');

  lines.push('Chat Highlights:');
  if (summary.chatHighlights.length === 0) {
    lines.push('- No chat messages this session.');
  } else {
    summary.chatHighlights.forEach((h) => {
      lines.push(`Q: ${h.question}`);
      lines.push(h.isFallback ? 'A: [no match — flagged for follow-up]' : `A: ${h.answer ?? '[no reply]'}`);
      lines.push('');
    });
  }

  return lines.join('\n').trim();
};

export { formatSummaryAsText, formatDuration, formatDurationClock };

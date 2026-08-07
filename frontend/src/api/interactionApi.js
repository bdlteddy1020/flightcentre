const record = async (sessionId, payload) => {
  const res = await fetch(`/api/sessions/${sessionId}/interactions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to record interaction');
};

export default { record };

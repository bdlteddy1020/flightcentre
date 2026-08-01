const createSession = async () => {
  const res = await fetch('/api/sessions', { method: 'POST' });
  if (!res.ok) throw new Error('Failed to create session');
  return res.json(); // { sessionId }
};

const endSession = async (sessionId) => {
  const res = await fetch(`/api/sessions/${sessionId}/end`, { method: 'PATCH' });
  if (!res.ok) throw new Error('Failed to end session');
  return res.json();
};

export default { createSession, endSession };

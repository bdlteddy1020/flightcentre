const withStatus = async (res) => {
  if (!res.ok) {
    const error = new Error(`Request failed with status ${res.status}`);
    error.status = res.status;
    throw error;
  }
  return res.json();
};

const sendMessage = async (sessionId, message) => {
  const res = await fetch('/api/chatbot/message', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId, message }),
  });
  return withStatus(res); // { mainText, followUpText, isFallback, matchedDestinationId }
};

const getHistory = async (sessionId) => {
  const res = await fetch(`/api/chatbot/history/${sessionId}`);
  return withStatus(res); // { history }
};

const clearHistory = async (sessionId) => {
  const res = await fetch(`/api/chatbot/history/${sessionId}`, { method: 'DELETE' });
  return withStatus(res);
};

export default { sendMessage, getHistory, clearHistory };

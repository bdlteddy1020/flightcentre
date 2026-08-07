const sendSummary = async ({ subject, text }) => {
  const res = await fetch('/api/notify/summary', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ subject, text }),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || 'Failed to send email');
  }
  return res.json();
};

export default { sendSummary };

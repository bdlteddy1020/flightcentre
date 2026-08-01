const request = require('supertest');
const app = require('../app');

const createSession = async () => {
  const res = await request(app).post('/api/sessions');
  return res.body.sessionId;
};

describe('POST /api/chatbot/message', () => {
  it('answers a price question with a matched destination and a follow-up', async () => {
    const sessionId = await createSession();
    const res = await request(app)
      .post('/api/chatbot/message')
      .send({ sessionId, message: 'how much is bali' });

    expect(res.status).toBe(200);
    expect(res.body.mainText).toMatch(/Bali/);
    expect(res.body.matchedDestinationId).toBe('bali');
    expect(res.body.isFallback).toBe(false);
    expect(res.body.followUpText.length).toBeGreaterThan(0);
  });

  it('falls back gracefully on an unrecognized message', async () => {
    const sessionId = await createSession();
    const res = await request(app)
      .post('/api/chatbot/message')
      .send({ sessionId, message: 'asdkjfhaskdjfh' });

    expect(res.status).toBe(200);
    expect(res.body.isFallback).toBe(true);
    expect(res.body.mainText.length).toBeGreaterThan(0);
  });

  it('recentres on the destination named in a later message', async () => {
    const sessionId = await createSession();
    await request(app).post('/api/chatbot/message').send({ sessionId, message: 'tell me about phuket' });
    const res = await request(app).post('/api/chatbot/message').send({ sessionId, message: 'tell me about fiji' });

    expect(res.body.matchedDestinationId).toBe('fiji');
  });

  it('400s when sessionId or message is missing', async () => {
    const res = await request(app).post('/api/chatbot/message').send({ message: 'hi' });
    expect(res.status).toBe(400);
  });

  it('404s for an unknown sessionId', async () => {
    const res = await request(app)
      .post('/api/chatbot/message')
      .send({ sessionId: 'does-not-exist', message: 'hi' });
    expect(res.status).toBe(404);
  });
});

describe('chat history reset', () => {
  it('clears history but is safe to call before any messages exist', async () => {
    const sessionId = await createSession();
    const res = await request(app).delete(`/api/chatbot/history/${sessionId}`);
    expect(res.status).toBe(200);
  });
});

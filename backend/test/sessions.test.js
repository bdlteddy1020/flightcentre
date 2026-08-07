const request = require('supertest');
const app = require('../app');

describe('session lifecycle', () => {
  it('creates a session, then ends it, so its history 404s afterwards', async () => {
    const createRes = await request(app).post('/api/sessions');
    expect(createRes.status).toBe(201);
    const { sessionId } = createRes.body;
    expect(sessionId).toBeTruthy();

    const historyRes = await request(app).get(`/api/chatbot/history/${sessionId}`);
    expect(historyRes.status).toBe(200);
    expect(historyRes.body.history).toEqual([]);

    const endRes = await request(app).patch(`/api/sessions/${sessionId}/end`);
    expect(endRes.status).toBe(200);
    expect(endRes.body.summary).toBeDefined();
    expect(endRes.body.summary.sessionId).toBe(sessionId);

    const afterEndRes = await request(app).get(`/api/chatbot/history/${sessionId}`);
    expect(afterEndRes.status).toBe(404);
  });

  it('404s ending an unknown session', async () => {
    const res = await request(app).patch('/api/sessions/does-not-exist/end');
    expect(res.status).toBe(404);
  });
});

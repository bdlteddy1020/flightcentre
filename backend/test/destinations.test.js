const request = require('supertest');
const app = require('../app');

describe('GET /api/destinations', () => {
  it('returns the 3 seeded destinations with lat/lng', async () => {
    const res = await request(app).get('/api/destinations');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(3);
    res.body.forEach((d) => {
      expect(typeof d.lat).toBe('number');
      expect(typeof d.lng).toBe('number');
    });
  });

  it('returns a single destination by id', async () => {
    const res = await request(app).get('/api/destinations/bali');
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Bali');
  });

  it('404s for an unknown id', async () => {
    const res = await request(app).get('/api/destinations/atlantis');
    expect(res.status).toBe(404);
  });
});

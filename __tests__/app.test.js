const request = require('supertest');
const app = require('../app');

describe('Job Tracker API', () => {

  // POST /jobs
  describe('POST /jobs', () => {
    it('should create a new job application', async () => {
      const res = await request(app)
        .post('/jobs')
        .send({ company: 'WebMD', role: 'Associate Engineer' });
      expect(res.statusCode).toBe(201);
      expect(res.body.company).toBe('WebMD');
      expect(res.body.role).toBe('Associate Engineer');
      expect(res.body.status).toBe('applied');
    });

    it('should return 400 if company or role is missing', async () => {
      const res = await request(app)
        .post('/jobs')
        .send({ company: 'WebMD' });
      expect(res.statusCode).toBe(400);
    });
  });

  // GET /jobs
  describe('GET /jobs', () => {
    it('should return all job applications', async () => {
      const res = await request(app).get('/jobs');
      expect(res.statusCode).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });
  });

  // GET /jobs/:id
  describe('GET /jobs/:id', () => {
    it('should return a single job by ID', async () => {
      const created = await request(app)
        .post('/jobs')
        .send({ company: 'Kodediva', role: 'PHP Developer' });
      const res = await request(app).get(`/jobs/${created.body.id}`);
      expect(res.statusCode).toBe(200);
      expect(res.body.company).toBe('Kodediva');
    });

    it('should return 404 for a non-existent job', async () => {
      const res = await request(app).get('/jobs/9999');
      expect(res.statusCode).toBe(404);
    });
  });

  // PUT /jobs/:id
  describe('PUT /jobs/:id', () => {
    it('should update a job status', async () => {
      const created = await request(app)
        .post('/jobs')
        .send({ company: 'Mobility Ideal Health', role: 'Software Engineer I' });
      const res = await request(app)
        .put(`/jobs/${created.body.id}`)
        .send({ status: 'interviewing' });
      expect(res.statusCode).toBe(200);
      expect(res.body.status).toBe('interviewing');
    });

    it('should return 404 for a non-existent job', async () => {
      const res = await request(app)
        .put('/jobs/9999')
        .send({ status: 'interviewing' });
      expect(res.statusCode).toBe(404);
    });
  });

  // DELETE /jobs/:id
  describe('DELETE /jobs/:id', () => {
    it('should delete a job', async () => {
      const created = await request(app)
        .post('/jobs')
        .send({ company: 'Test Corp', role: 'Dev' });
      const res = await request(app).delete(`/jobs/${created.body.id}`);
      expect(res.statusCode).toBe(204);
    });

    it('should return 404 for a non-existent job', async () => {
      const res = await request(app).delete('/jobs/9999');
      expect(res.statusCode).toBe(404);
    });
  });

});
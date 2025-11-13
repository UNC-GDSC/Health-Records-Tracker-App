const request = require('supertest');
const app = require('../server');
const Patient = require('../models/Patient');

describe('Patient API Endpoints', () => {
  describe('GET /api/patients', () => {
    it('should return paginated patients', async () => {
      const res = await request(app)
        .get('/api/patients')
        .query({ page: 1, limit: 10 });

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('data');
      expect(res.body).toHaveProperty('pagination');
      expect(Array.isArray(res.body.data)).toBe(true);
    });

    it('should support search functionality', async () => {
      const res = await request(app)
        .get('/api/patients')
        .query({ search: 'test' });

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('data');
    });

    it('should support sorting', async () => {
      const res = await request(app)
        .get('/api/patients')
        .query({ sortBy: 'firstName', sortOrder: 'asc' });

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('data');
    });
  });

  describe('POST /api/patients', () => {
    it('should create a new patient with valid data', async () => {
      const newPatient = {
        firstName: 'Test',
        lastName: 'Patient',
        dateOfBirth: '1990-01-01',
        gender: 'Male',
        contactInfo: {
          phone: '+1-555-0199',
          email: 'test@example.com'
        }
      };

      const res = await request(app)
        .post('/api/patients')
        .send(newPatient);

      expect(res.statusCode).toBe(201);
      expect(res.body).toHaveProperty('_id');
      expect(res.body.firstName).toBe(newPatient.firstName);
    });

    it('should fail with invalid email', async () => {
      const invalidPatient = {
        firstName: 'Test',
        lastName: 'Patient',
        contactInfo: {
          email: 'invalid-email'
        }
      };

      const res = await request(app)
        .post('/api/patients')
        .send(invalidPatient);

      expect(res.statusCode).toBe(400);
      expect(res.body).toHaveProperty('error');
    });

    it('should fail without required fields', async () => {
      const res = await request(app)
        .post('/api/patients')
        .send({});

      expect(res.statusCode).toBe(400);
    });
  });

  describe('GET /api/patients/stats/summary', () => {
    it('should return patient statistics', async () => {
      const res = await request(app).get('/api/patients/stats/summary');

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('totalPatients');
      expect(res.body).toHaveProperty('recentPatients');
      expect(res.body).toHaveProperty('genderDistribution');
    });
  });
});

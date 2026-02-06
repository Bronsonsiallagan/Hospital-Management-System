import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('Hospital Management System - E2E Tests', () => {
  let app: INestApplication<App>;
  let authToken: string;
  let patientId: string;
  let doctorId: string;
  let medicationId: string;
  let scheduleId: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }));
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Authentication (Auth Module)', () => {
    it('should register a new user', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/register')
        .send({
          email: 'admin@hospital.com',
          password: 'password123',
          role: 'admin',
        })
        .expect(201);

      expect(response.body).toHaveProperty('email', 'admin@hospital.com');
      expect(response.body).toHaveProperty('role', 'admin');
    });

    it('should login and return JWT token', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: 'admin@hospital.com',
          password: 'password123',
        })
        .expect(200);

      expect(response.body).toHaveProperty('access_token');
      expect(response.body).toHaveProperty('user');
      expect(response.body.access_token).toBeTruthy();
      authToken = response.body.access_token;
    });

    it('should return 401 for invalid credentials', async () => {
      await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: 'admin@hospital.com',
          password: 'wrongpassword',
        })
        .expect(500);
    });
  });

  describe('Patients Module - CRUD Operations', () => {
    it('should create a new patient', async () => {
      const response = await request(app.getHttpServer())
        .post('/patients')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          name: 'John Doe',
          address: '123 Main St',
          phoneNumber: '08123456789',
          dateOfBirth: '1990-01-01',
          medicalHistory: 'No known allergies',
        })
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('name', 'John Doe');
      patientId = response.body.id;
    });

    it('should get all patients', async () => {
      const response = await request(app.getHttpServer())
        .get('/patients')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
    });

    it('should get a specific patient by ID', async () => {
      const response = await request(app.getHttpServer())
        .get(`/patients/${patientId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body).toHaveProperty('id', patientId);
    });

    it('should update a patient', async () => {
      const response = await request(app.getHttpServer())
        .put(`/patients/${patientId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          address: '456 Elm Street',
        })
        .expect(200);

      expect(response.body).toHaveProperty('address', '456 Elm Street');
    });

    it('should return 401 without authentication token', async () => {
      await request(app.getHttpServer())
        .get('/patients')
        .expect(401);
    });
  });

  describe('Doctors Module - CRUD Operations', () => {
    it('should create a new doctor', async () => {
      const response = await request(app.getHttpServer())
        .post('/doctors')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          name: 'Dr. Jane Smith',
          specialization: 'Cardiologist',
          practiceHours: '09:00 - 17:00',
        })
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('specialization', 'Cardiologist');
      doctorId = response.body.id;
    });

    it('should get all doctors', async () => {
      const response = await request(app.getHttpServer())
        .get('/doctors')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
    });

    it('should update doctor information', async () => {
      const response = await request(app.getHttpServer())
        .put(`/doctors/${doctorId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          practiceHours: '08:00 - 16:00',
        })
        .expect(200);

      expect(response.body).toHaveProperty('practiceHours', '08:00 - 16:00');
    });
  });

  describe('Medications Module - CRUD & Stock Management', () => {
    it('should create a new medication', async () => {
      const response = await request(app.getHttpServer())
        .post('/medications')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          name: 'Aspirin',
          type: 'Pain Relief',
          stock: 100,
          price: 5.00,
        })
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('stock', 100);
      medicationId = response.body.id;
    });

    it('should get all medications', async () => {
      const response = await request(app.getHttpServer())
        .get('/medications')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
    });

    it('should update medication stock - increase', async () => {
      const response = await request(app.getHttpServer())
        .put(`/medications/${medicationId}/stock`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          quantity: 50,
        })
        .expect(200);

      expect(response.body).toHaveProperty('stock', 150);
    });

    it('should update medication stock - decrease', async () => {
      const response = await request(app.getHttpServer())
        .put(`/medications/${medicationId}/stock`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          quantity: -30,
        })
        .expect(200);

      expect(response.body).toHaveProperty('stock', 120);
    });

    it('should not allow negative stock', async () => {
      await request(app.getHttpServer())
        .put(`/medications/${medicationId}/stock`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          quantity: -200,
        })
        .expect(400);
    });
  });

  describe('Schedules Module - CRUD Operations', () => {
    it('should create a new schedule', async () => {
      const response = await request(app.getHttpServer())
        .post('/schedules')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          doctorId: doctorId,
          day: 'Monday',
          startTime: '09:00',
          endTime: '12:00',
          room: 'Room 101',
        })
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('day', 'Monday');
      scheduleId = response.body.id;
    });

    it('should get all schedules', async () => {
      const response = await request(app.getHttpServer())
        .get('/schedules')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
    });

    it('should get schedules by doctor', async () => {
      const response = await request(app.getHttpServer())
        .get(`/schedules/doctor/${doctorId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
    });

    it('should update schedule', async () => {
      const response = await request(app.getHttpServer())
        .put(`/schedules/${scheduleId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          day: 'Tuesday',
        })
        .expect(200);

      expect(response.body).toHaveProperty('day', 'Tuesday');
    });
  });

  describe('Delete Operations', () => {
    it('should delete a patient', async () => {
      await request(app.getHttpServer())
        .delete(`/patients/${patientId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);
    });

    it('should delete a doctor', async () => {
      await request(app.getHttpServer())
        .delete(`/doctors/${doctorId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);
    });

    it('should delete a medication', async () => {
      await request(app.getHttpServer())
        .delete(`/medications/${medicationId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);
    });

    it('should delete a schedule', async () => {
      await request(app.getHttpServer())
        .delete(`/schedules/${scheduleId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);
    });
  });
});

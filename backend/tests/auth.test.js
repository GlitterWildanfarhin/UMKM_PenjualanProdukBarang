const request = require('supertest');
const app = require('../src/server');

describe('Integration Test Endpoint Autentikasi & RBAC (Backend - Peran 2)', () => {
  const uniqueEmail = `test_${Date.now()}@umkm.id`;
  const testUser = {
    name: 'Budi Santoso',
    email: uniqueEmail,
    password: 'PasswordKuat123!',
  };
  let customerToken = '';

  it('TC-BE-01: registrasi akun baru sukses mengembalikan HTTP 201 Created', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send(testUser);

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user).toHaveProperty('email', testUser.email);
    expect(res.body.user).not.toHaveProperty('password');
  });

  it('TC-BE-02: menolak registrasi dengan email duplikat (HTTP 409 Conflict)', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send(testUser);

    expect(res.statusCode).toBe(409);
    expect(res.body).toHaveProperty('error');
  });

  it('TC-BE-03: login sukses menghasilkan HTTP 200 OK dan token JWT', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: testUser.email, password: testUser.password });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
    customerToken = res.body.token;
  });

  it('TC-BE-04: menolak login dengan password salah (HTTP 401 Unauthorized)', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: testUser.email, password: 'SalahPassword!' });

    expect(res.statusCode).toBe(401);
    expect(res.body).toHaveProperty('error', 'Email atau kata sandi salah.');
  });

  it('TC-BE-05: menolak akses endpoint terproteksi tanpa token (HTTP 401)', async () => {
    const res = await request(app).get('/api/admin/orders');

    expect(res.statusCode).toBe(401);
    expect(res.body).toHaveProperty('error');
  });

  it('TC-BE-06: menolak akses endpoint admin oleh role non-admin (HTTP 403)', async () => {
    const res = await request(app)
      .get('/api/admin/orders')
      .set('Authorization', `Bearer ${customerToken}`);

    expect(res.statusCode).toBe(403);
    expect(res.body).toHaveProperty('error', 'Akses khusus admin.');
  });
});

const request = require('supertest');
const app = require('../src/app');

describe('Pruebas de Inventario Express', () => {

  test('La página principal debe funcionar', async () => {
    const response = await request(app).get('/');

    expect(response.statusCode).toBe(200);
    expect(response.text).toContain('Inventario Express');
  });

  test('El estado del sistema debe ser correcto', async () => {
    const response = await request(app).get('/health');

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe('ok');
    expect(response.body.message).toBe('Sistema de inventario activo');
  });

  test('Debe mostrar los productos del inventario', async () => {
    const response = await request(app).get('/products');

    expect(response.statusCode).toBe(200);
    expect(response.body.length).toBeGreaterThan(0);
    expect(response.body[0].name).toBe('Arroz');
  });

});

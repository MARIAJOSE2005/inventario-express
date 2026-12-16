
const express = require('express');

const app = express();

app.use(express.json());

// Productos del inventario
const products = [
  { id: 1, name: 'Arroz', stock: 25 },
  { id: 2, name: 'Aceite', stock: 10 },
  { id: 3, name: 'Azucar', stock: 18 },
  { id: 4, name: 'Leche', stock: 30 }
];

// Página principal
app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Inventario Express</title>
      </head>
      <body>
        <h1>Inventario Express</h1>
        <h2>Sistema de control de inventario</h2>
        <p>Bienvenido al sistema de inventario.</p>
        <p>Consulta los productos disponibles en nuestra API.</p>
        <a href="/products">Ver productos</a>
      </body>
    </html>
  `);
});

// Estado del sistema
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Sistema de inventario activo'
  });
});

// Listado de productos
app.get('/products', (req, res) => {
  res.json(products);
});

module.exports = app;

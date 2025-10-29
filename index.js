const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/inicio', (req, res) => {
  res.send('Estas en la seccion Inicio');
});

app.get('/productos', (req, res) => {
  res.send('Estas en la seccion Productos');
});

app.get('/servicios', (req, res) => {
  res.send('Estas en la seccion Servicios');
});

app.get('/proyectos', (req, res) => {
  res.send('Estas en la seccion Proyectos');
});

app.get('/contacto', (req, res) => {
  res.send('Estas en la seccion Contacto');
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});



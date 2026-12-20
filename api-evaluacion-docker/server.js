const express = require('express');
const app = express();

const ENTORNO = process.env.ENTORNO || 'desarrollo';
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    nombre: 'Inventario Express',
    descripcion: 'API de evaluación Docker',
    entorno: ENTORNO
  });
});

app.get('/estado', (req, res) => {
  res.json({
    activo: true,
    servicio: 'inventario'
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`API (${ENTORNO}) escuchando en puerto ${PORT}`);
});

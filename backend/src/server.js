require('dotenv').config();
const express = require('express');
const cors = require('cors');
const conectarDB = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/rescates', require('./routes/rescateRoutes'));

// Manejo de errores: datos o ID inválidos = 400
app.use((err, req, res, next) => {
  const invalido = ['ValidationError', 'CastError'].includes(err.name) || err.status === 400;
  res.status(invalido ? 400 : 500)
    .json({ mensaje: invalido ? err.message : 'Error interno del servidor' });
});

const PORT = process.env.PORT || 3000;

conectarDB()
  .then(() => app.listen(PORT, () => console.log(`API en http://localhost:${PORT}`)))
  .catch(err => { console.error('Error de conexión:', err.message); process.exit(1); });

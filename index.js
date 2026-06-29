const express = require('express');
const mongoose = require('mongoose');
const conectarDB = require('./config/db');
const cors = require('cors');
require('dotenv').config();

const app = express();

conectarDB();

app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/servicios', require('./routes/servicio.routes'));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
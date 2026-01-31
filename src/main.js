const express = require('express');
const cors = require('cors');
const path = require('path');
const fileUpload = require('express-fileupload');
const { connectDB } = require('./models/database');

const app = express();
const PORT = process.env.PORT || 3000;

// 1. Conectar a Base de Datos (MySQL)
connectDB();

// 2. Middlewares Globales
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload());

// Carpeta pública para comprobantes
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// 3. Rutas de la API
app.use('/api/auth', require('./api/auth'));
app.use('/api/estudiantes', require('./api/estudiantes'));
app.use('/api/inscripciones', require('./api/inscripciones'));
app.use('/api/pagos', require('./api/pagos'));
app.use('/api/documentos', require('./api/documentos'));

// 4. Iniciar Servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
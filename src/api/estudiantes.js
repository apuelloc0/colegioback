const express = require('express');
const router = express.Router();
const { Estudiante } = require('../models/tablas');
const { protect, authorize } = require('../middleware/authMiddleware');

// Listar todos (Solo Secretaria y Admin)
router.get('/', protect, authorize('secretaria', 'admin'), async (req, res) => {
  const estudiantes = await Estudiante.findAll({ include: 'representante' });
  res.json(estudiantes);
});

// Crear estudiante
router.post('/', protect, authorize('secretaria', 'admin'), async (req, res) => {
  const nuevo = await Estudiante.create(req.body);
  res.status(201).json(nuevo);
});

module.exports = router;
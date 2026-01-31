const express = require('express');
const router = express.Router();
const { Inscripcion } = require('../models/tablas');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, async (req, res) => {
  // Lógica de cupos iría aquí
  const inscripcion = await Inscripcion.create(req.body);
  res.status(201).json(inscripcion);
});

module.exports = router;
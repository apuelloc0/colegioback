const express = require('express');
const router = express.Router();
const { Pago } = require('../models/tablas');
const { protect, authorize } = require('../middleware/authMiddleware');

// Registrar pago (Caja o Representante)
router.post('/', protect, async (req, res) => {
  const pago = await Pago.create(req.body);
  res.status(201).json(pago);
});

module.exports = router;
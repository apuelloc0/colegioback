const express = require('express');
const router = express.Router();
const path = require('path');

// Subir un documento (PDF o Imagen)
router.post('/upload', async (req, res) => {
  if (!req.files || !req.files.file) {
    return res.status(400).json({ message: 'No se subió ningún archivo' });
  }

  const file = req.files.file;
  const fileName = `${Date.now()}_${file.name}`;
  const uploadPath = path.join(__dirname, '../../uploads', fileName);

  file.mv(uploadPath, (err) => {
    if (err) return res.status(500).send(err);
    // Devolvemos la URL para que el frontend sepa dónde quedó
    res.json({ url: `/uploads/${fileName}`, message: 'Archivo subido correctamente' });
  });
});

module.exports = router;

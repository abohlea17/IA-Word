const express = require('express');
const multer = require('multer');
const upload = multer({ dest: 'tmp/' });
const router = express.Router();

// POST /api/pdf - upload PDF and analyze (placeholder)
router.post('/', upload.single('file'), async (req, res) => {
  try {
    // TODO: extraire texte via pdf-parse / Tika / autre, puis envoyer à IA
    res.json({ message: 'Endpoint PDF reçu (implémentation à compléter)' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur traitement PDF' });
  }
});

module.exports = router;

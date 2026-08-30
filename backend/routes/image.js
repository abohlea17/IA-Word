const express = require('express');
const router = express.Router();
const iaImage = require('../services/openai'); // utilise la même lib pour l'instant

// POST /api/image
router.post('/', async (req, res) => {
  try {
    const { prompt, size = '1024x1024' } = req.body;
    const result = await iaImage.generateImage({ prompt, size });
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur génération image' });
  }
});

module.exports = router;

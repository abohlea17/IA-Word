const express = require('express');
const router = express.Router();
const iaService = require('../services/openai');

// POST /api/translate
router.post('/', async (req, res) => {
  try {
    const { text, target } = req.body;
    const prompt = `Traduire en ${target} :\n\n${text}`;
    const response = await iaService.sendMessage({ message: prompt });
    res.json({ translation: response.reply || response });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur traduction' });
  }
});

module.exports = router;

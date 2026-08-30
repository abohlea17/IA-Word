const express = require('express');
const router = express.Router();
const iaService = require('../services/openai'); // bascule selon PROVIDER si nécessaire

// POST /api/chat
router.post('/', async (req, res) => {
  try {
    const { message, context } = req.body;
    const reply = await iaService.sendMessage({ message, context });
    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

module.exports = router;

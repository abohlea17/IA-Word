// Placeholder pour Gemini — implémentez l'appel en fonction de l'API Google Gemini (clé, endpoint).
async function sendMessage({ message, context }) {
  // Implementer Gemini call si vous choisissez PROVIDER=gemini
  return { reply: `Réponse simulée (Gemini) à: ${message}` };
}

module.exports = { sendMessage };

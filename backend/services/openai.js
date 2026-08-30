const axios = require('axios');
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';

if (!OPENAI_API_KEY) {
  console.warn('OPENAI_API_KEY not set. OpenAI service will not work until set in .env');
}

async function sendMessage({ message, context = [] }) {
  // Appel simple aux Chat Completions
  try {
    const payload = {
      model: OPENAI_MODEL,
      messages: [
        ...context,
        { role: 'user', content: message }
      ],
      max_tokens: 800
    };

    const res = await axios.post('https://api.openai.com/v1/chat/completions', payload, {
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    const reply = res.data?.choices?.[0]?.message?.content || '';
    return { reply };
  } catch (err) {
    console.error('OpenAI error', err?.response?.data || err.message);
    throw err;
  }
}

async function generateImage({ prompt, size = '1024x1024' }) {
  try {
    const payload = {
      prompt,
      n: 1,
      size
    };
    const res = await axios.post('https://api.openai.com/v1/images/generations', payload, {
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    // base64 or url selon réponse
    const image = res.data?.data?.[0]?.url || res.data?.data?.[0]?.b64_json;
    return { image };
  } catch (err) {
    console.error('OpenAI image error', err?.response?.data || err.message);
    throw err;
  }
}

module.exports = { sendMessage, generateImage };

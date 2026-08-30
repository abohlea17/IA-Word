// Placeholder for speech recognition / TTS integrations
// Implement Web Speech API or connect to backend STT/TTS services
export async function startSpeechRecognition() {
  console.warn('Speech recognition not yet implemented');
}

export async function speakText(text) {
  try {
    const u = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(u);
  } catch (e) {
    console.error('TTS error', e);
  }
}

const HISTORY_KEY = 'iaword_history';

function loadHistory() {
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); }
  catch { return []; }
}

function saveMessage(message) {
  const h = loadHistory();
  h.push({ ...message, timestamp: new Date().toISOString() });
  localStorage.setItem(HISTORY_KEY, JSON.stringify(h));
}

window.saveMessage = saveMessage;
window.loadHistory = loadHistory;

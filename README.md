# IA-Word

Assistant IA web complet — chat, génération d'images, traduction, analyse PDF, reconnaissance vocale, etc.

## Structure
Voir l'arborescence fournie dans le brief.

## Prérequis
- Node.js 18+
- npm ou yarn
- (Optionnel) MongoDB si vous utilisez la configuration MongoDB

## Installation
1. Cloner le projet ou copier les fichiers.
2. Installer les dépendances :
   ```bash
   npm install
   ```
3. Copier `.env.example` en `.env` et remplir les clés (`OPENAI_API_KEY`, etc).

## Scripts
- `npm run dev` — démarre le serveur en développement (nodemon).
- `npm start` — démarre le serveur en production.

## Déploiement
- Frontend : GitHub Pages (build statique si nécessaire).
- Backend : Render / Heroku / Vercel (Node) — configurez vos variables d'environnement sur la plateforme.

## Notes
- Les services OpenAI / Gemini sont fournis comme modules ; il faut ajouter vos clés dans `.env`.
- L'historique est stocké pour l'instant dans `backend/database/history.json`. Pour production, utilisez MongoDB/Firebase.

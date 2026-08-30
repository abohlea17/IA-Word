const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const chatRouter = require('./routes/chat');
const imageRouter = require('./routes/image');
const translateRouter = require('./routes/translate');
const pdfRouter = require('./routes/pdf');

const app = express();
app.use(cors());
app.use(express.json());

// API routes
app.use('/api/chat', chatRouter);
app.use('/api/image', imageRouter);
app.use('/api/translate', translateRouter);
app.use('/api/pdf', pdfRouter);

// Serve frontend (if you put built files in `public`)
app.use(express.static(path.join(__dirname, '..'))); // serve project root for static testing

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`IA-Word server running on port ${PORT}`));

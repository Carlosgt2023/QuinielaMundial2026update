const express = require('express');
const cors = require('cors');
const path = require('path');
const { getDb } = require('./db/database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API routes
app.use('/api', require('./routes/api'));

// SPA fallback — serve index.html for any non-API route
app.get('/{*path}', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Initialize DB then start server
getDb().then(() => {
  app.listen(PORT, () => {
    console.log(`\n  ⚽  Quiniela Mundial 2026 | Zseries`);
    console.log(`  🌐  http://localhost:${PORT}\n`);
  });
}).catch(err => {
  console.error('Error inicializando DB:', err);
  process.exit(1);
});

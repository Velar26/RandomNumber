const express = require('express');
const app = express();

// GET /message
app.get('/message', (req, res) => {
  res.json({ message: 'Welcome to my API on Render 🎉' });
});

// GET /about
app.get('/about', (req, res) => {
  res.json({
    name: 'YOUR NAME HERE',
    project: 'Simple Express.js API for Render deployment task'
  });
});

// GET /random-number
app.get('/random-number', (req, res) => {
  const number = Math.floor(Math.random() * 10) + 1; // 1..10
  res.json({ number });
});

// Optional root
app.get('/', (req, res) => {
  res.json({ status: 'ok' });
});

// 404 fallback (optional)
app.use((req, res) => res.status(404).json({ error: 'Not Found' }));

const PORT = process.env.PORT || 3000; // Render sets PORT for you
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

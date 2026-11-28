// Lab 20.1: Demonstrate the use of middleware in Express
const express = require('express');

const app = express();
const PORT = 3014;

// Application-level logger & timing middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start}ms)`);
  });
  next();
});

// Route-level guard middleware
function checkToken(req, res, next) {
  if (req.query.token === 'wt123') {
    req.user = { role: 'student' };
    return next();
  }
  return res.status(401).json({ error: 'Unauthorized: pass ?token=wt123' });
}

app.get('/', (req, res) => {
  res.json({ message: 'Public route passed through logger middleware.' });
});

app.get('/protected', checkToken, (req, res) => {
  res.json({ message: 'Access granted by route middleware!', user: req.user });
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Lab 20.1 Middleware server running at http://localhost:${PORT}`));
}

module.exports = app;

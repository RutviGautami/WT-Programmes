// Lab 20.2: Demonstrate the use of static middleware in Express
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3015;

app.use(express.static(path.join(__dirname, 'public')));

if (require.main === module) {
  app.listen(PORT, () => console.log(`Lab 20.2 Static Middleware running at http://localhost:${PORT}`));
}

module.exports = app;

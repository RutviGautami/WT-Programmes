// Lab 19.1: Hello World webapp using ExpressJS
const express = require('express');

const app = express();
const PORT = 3011;

app.get('/', (req, res) => {
  res.send('<h1>Hello World from ExpressJS!</h1><p>Lab 19.1</p>');
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Lab 19.1 running at http://localhost:${PORT}`));
}

module.exports = app;

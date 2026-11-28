// Lab 19.3: Webapp reading about.txt, contact.txt and displaying using Express
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3013;

function sendTextFile(res, fileName) {
  const filePath = path.join(__dirname, 'files', fileName);
  fs.readFile(filePath, 'utf8', (err, content) => {
    if (err) return res.status(500).send('Unable to read file: ' + err.message);
    res.type('text/plain').send(content);
  });
}

app.get('/', (req, res) => res.send('Use /about or /contact to read text files via Express.'));
app.get('/about', (req, res) => sendTextFile(res, 'about.txt'));
app.get('/contact', (req, res) => sendTextFile(res, 'contact.txt'));

if (require.main === module) {
  app.listen(PORT, () => console.log(`Lab 19.3 running at http://localhost:${PORT}`));
}

module.exports = app;

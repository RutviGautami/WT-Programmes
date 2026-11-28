// Lab 18.3: Webapp in NodeJS reading text files (about.txt, contact.txt, etc.) via http core module
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3003;
const filesMap = {
  '/': 'home.txt',
  '/about': 'about.txt',
  '/contact': 'contact.txt',
};

const server = http.createServer((req, res) => {
  const filename = filesMap[req.url];
  if (!filename) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('404 Not Found. Try /, /about, or /contact');
  }

  const filePath = path.join(__dirname, 'files', filename);
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Error reading file: ' + err.message);
    }
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(data);
  });
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Lab 18.3 File-Reader HTTP server running at http://localhost:${PORT}`);
  });
}

module.exports = server;

// Lab 18.1: Create a hello world webapp using "http" core module in NodeJS
const http = require('http');

const PORT = 3001;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end('<h1>Hello World from NodeJS HTTP Core Module!</h1><p>Course: 2301CS303 - Web Technology</p>');
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Lab 18.1 HTTP Hello World server running at http://localhost:${PORT}`);
  });
}

module.exports = server;

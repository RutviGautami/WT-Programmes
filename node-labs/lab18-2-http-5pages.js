// Lab 18.2: Create a webapp with 5 pages using "http" core module in NodeJS
const http = require('http');

const PORT = 3002;

const nav = `
  <nav style="margin-bottom:16px;">
    <a href="/">Home</a> |
    <a href="/about">About</a> |
    <a href="/courses">Courses</a> |
    <a href="/faculty">Faculty</a> |
    <a href="/contact">Contact</a>
  </nav>
`;

const pages = {
  '/': '<h1>Home Page</h1><p>Welcome to our 5-page NodeJS HTTP web application.</p>',
  '/about': '<h1>About Us</h1><p>Department of Computer Science & Engineering, Darshan University.</p>',
  '/courses': '<h1>Courses</h1><p>2301CS303 - Web Technology (JS, React, Node, Express, MongoDB).</p>',
  '/faculty': '<h1>Faculty</h1><p>Experienced mentors guiding full-stack development labs.</p>',
  '/contact': '<h1>Contact Us</h1><p>Email: info@darshan.ac.in | Rajkot, Gujarat.</p>',
};

const server = http.createServer((req, res) => {
  const html = pages[req.url];
  if (html) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`${nav}${html}`);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`${nav}<h1>404 - Page Not Found</h1>`);
  }
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Lab 18.2 5-page HTTP server running at http://localhost:${PORT}`);
  });
}

module.exports = server;

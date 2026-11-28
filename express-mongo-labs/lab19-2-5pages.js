// Lab 19.2: Webapp with 5 pages using ExpressJS
const express = require('express');

const app = express();
const PORT = 3012;

const nav = `
  <nav style="margin-bottom:16px;">
    <a href="/">Home</a> |
    <a href="/about">About</a> |
    <a href="/courses">Courses</a> |
    <a href="/faculty">Faculty</a> |
    <a href="/contact">Contact</a>
  </nav>
`;

app.get('/', (req, res) => res.send(`${nav}<h1>Home Page</h1><p>ExpressJS 5-page webapp.</p>`));
app.get('/about', (req, res) => res.send(`${nav}<h1>About Page</h1><p>Darshan University CSE Department.</p>`));
app.get('/courses', (req, res) => res.send(`${nav}<h1>Courses Page</h1><p>2301CS303 - Web Technology.</p>`));
app.get('/faculty', (req, res) => res.send(`${nav}<h1>Faculty Page</h1><p>Experienced full-stack faculty.</p>`));
app.get('/contact', (req, res) => res.send(`${nav}<h1>Contact Page</h1><p>Email: info@darshan.ac.in</p>`));

if (require.main === module) {
  app.listen(PORT, () => console.log(`Lab 19.2 running at http://localhost:${PORT}`));
}

module.exports = app;

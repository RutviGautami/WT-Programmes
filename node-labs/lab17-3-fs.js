// Lab 17.3: Demonstrate "fs" core module in NodeJS
const fs = require('fs');
const path = require('path');

const demoFile = path.join(__dirname, 'fs-demo.txt');

console.log('=== fs Core Module ===');
fs.writeFileSync(demoFile, 'Hello from Node.js fs module!\n', 'utf8');
fs.appendFileSync(demoFile, 'Appended second line.\n', 'utf8');

const content = fs.readFileSync(demoFile, 'utf8');
console.log('File Content:\n' + content.trim());

const stats = fs.statSync(demoFile);
console.log('Is File:', stats.isFile(), '| Size (bytes):', stats.size);

fs.unlinkSync(demoFile);
console.log('Demo file cleaned up successfully.');

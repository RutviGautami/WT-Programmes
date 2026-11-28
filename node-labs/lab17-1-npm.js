// Lab 17.1: Demonstrate the use of Node Package Manager (NPM)
const pkg = require('./package.json');

console.log('=== NPM Demonstration ===');
console.log('Package Name   :', pkg.name);
console.log('Version        :', pkg.version);
console.log('Description    :', pkg.description);
console.log('NPM Scripts    :', Object.keys(pkg.scripts).join(', '));
console.log('Node Version   :', process.version);
console.log('Run any lab using: npm run <script-name>');

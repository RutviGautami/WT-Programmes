// Lab 17.2: Demonstrate "path" core module in NodeJS
const path = require('path');

const sampleFile = __filename;

console.log('=== path Core Module ===');
console.log('dirname   :', path.dirname(sampleFile));
console.log('basename  :', path.basename(sampleFile));
console.log('extname   :', path.extname(sampleFile));
console.log('parse     :', path.parse(sampleFile));
console.log('join      :', path.join(__dirname, 'files', 'about.txt'));
console.log('resolve   :', path.resolve('files', 'contact.txt'));
console.log('normalize :', path.normalize('D:\\Rutvi\\WT-Programmes-main\\..\\WT-Programmes-main'));

// Lab 17.5 & 17.6: Explore 10 other core modules in NodeJS
const os = require('os');
const url = require('url');
const EventEmitter = require('events');
const crypto = require('crypto');
const util = require('util');
const querystring = require('querystring');
const zlib = require('zlib');
const assert = require('assert');
const { Readable } = require('stream');
const timers = require('timers');

console.log('=== 10 NodeJS Core Modules Demo ===');

// 1. os
console.log('1. os       -> Platform:', os.platform(), '| CPUs:', os.cpus().length);

// 2. url
const parsedUrl = new url.URL('https://darshan.ac.in:8080/courses?code=2301CS303');
console.log('2. url      -> Host:', parsedUrl.host, '| Search:', parsedUrl.searchParams.get('code'));

// 3. events
const emitter = new EventEmitter();
emitter.on('greet', (name) => console.log('3. events   -> Event received for:', name));
emitter.emit('greet', 'Web Technology');

// 4. crypto
const hash = crypto.createHash('sha256').update('DarshanUniversity').digest('hex');
console.log('4. crypto   -> SHA-256:', hash.slice(0, 24) + '...');

// 5. util
console.log('5. util     ->', util.format('Formatted: %s - Lab %d', 'NodeJS', 17));

// 6. querystring
console.log('6. querystring ->', querystring.stringify({ course: 'WT', sem: 3 }));

// 7. zlib
const compressed = zlib.gzipSync('Hello zlib compression!');
const decompressed = zlib.gunzipSync(compressed).toString();
console.log('7. zlib     -> Compressed bytes:', compressed.length, '| Decompressed:', decompressed);

// 8. assert
assert.strictEqual(2 + 2, 4);
console.log('8. assert   -> assert.strictEqual(2 + 2, 4) passed');

// 9. stream
const readable = Readable.from(['Stream ', 'chunk ', 'demo']);
let streamText = '';
readable.on('data', (chunk) => { streamText += chunk; });
readable.on('end', () => console.log('9. stream   ->', streamText));

// 10. timers
timers.setImmediate(() => {
  console.log('10. timers  -> setImmediate executed!');
});

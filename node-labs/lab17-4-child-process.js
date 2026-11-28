// Lab 17.4: Demonstrate "child_process" core module in NodeJS
const { execSync, spawnSync } = require('child_process');

console.log('=== child_process Core Module ===');
const nodeVer = execSync('node -v', { encoding: 'utf8' }).trim();
console.log('execSync("node -v") ->', nodeVer);

const child = spawnSync(process.execPath, ['-e', 'console.log("Hello from spawned child process!")'], {
  encoding: 'utf8',
});
console.log('spawnSync stdout ->', child.stdout.trim());

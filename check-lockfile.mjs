// Lock file integrity check
// Verifies that fixed packages remain at or above their safe versions
import fs from 'fs';
import path from 'path';

const LOCK_FILE = path.resolve('/root/work/GG1506-GGAL-230517-1-1224230522/repo/MovieFlex/movieflex-ui/package-lock.json');
const pkg = JSON.parse(fs.readFileSync(LOCK_FILE, 'utf-8'));

function compareVersions(actual, minimum) {
  const aParts = actual.split('.').map(Number);
  const mParts = minimum.split('.').map(Number);
  for (let i = 0; i < Math.max(aParts.length, mParts.length); i++) {
    const a = aParts[i] || 0;
    const m = mParts[i] || 0;
    if (a > m) return 1;
    if (a < m) return -1;
  }
  return 0;
}

const checks = [
  // Package name: [minimum safe version, actual locked version]
  ['@babel/core', ['7.29.1', pkg.dependencies['@babel/core'].version]],
  ['@grpc/grpc-js', ['1.13.6', pkg.dependencies['@grpc/grpc-js'].version]],
  ['shell-quote', ['1.9.0', pkg.dependencies['shell-quote'].version]],
  ['websocket-driver', ['0.8.3', pkg.dependencies['websocket-driver'].version]],
  ['ws', ['8.23.0', pkg.dependencies['ws'].version]],
  ['underscore', ['1.13.8', pkg.dependencies['underscore'].version]],
  ['yaml', ['1.10.3', pkg.dependencies['yaml'].version]],
  ['axios', ['1.22.0', pkg.dependencies['axios'].version]],
  ['svgo', ['2.8.4', pkg.dependencies['svgo'].version]],
  ['domutils', ['2.8.0', pkg.dependencies['domutils'].version]],
  ['nth-check', ['2.0.1', pkg.dependencies['nth-check'].version]],
  ['serialize-javascript', ['7.1.3', pkg.dependencies['serialize-javascript'].version]],
  ['webpack-dev-middleware', ['7.4.6', pkg.dependencies['webpack-dev-middleware'].version]],
  ['@tootallnate/once', ['2.0.1', pkg.dependencies['@tootallnate/once'].version]],
  ['css-what', ['8.0.0', pkg.dependencies['css-what'].version]],
];

let passed = true;
for (const [name, [minVersion, actualVersion]] of checks) {
  const cmp = compareVersions(actualVersion, minVersion);
  if (cmp < 0) {
    console.error(`FAIL: ${name} is at ${actualVersion}, but minimum safe version is ${minVersion}`);
    passed = false;
  } else {
    console.log(`PASS: ${name} is at ${actualVersion} (>= ${minVersion})`);
  }
}

if (!passed) {
  process.exit(1);
}
console.log('All checks passed!');

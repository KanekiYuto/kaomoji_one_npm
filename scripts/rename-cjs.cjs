const fs = require('fs');
const path = require('path');

const outDir = path.resolve(__dirname, '..', 'dist', 'cjs');

if (!fs.existsSync(outDir)) {
  process.exit(0);
}

for (const entry of fs.readdirSync(outDir, { withFileTypes: true })) {
  if (!entry.isFile()) continue;
  if (!entry.name.endsWith('.js')) continue;

  const from = path.join(outDir, entry.name);
  const to = path.join(outDir, entry.name.replace(/\.js$/, '.cjs'));
  fs.renameSync(from, to);
}
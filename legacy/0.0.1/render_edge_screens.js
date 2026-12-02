const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const base = path.join(__dirname, 'index.html').replace(/\\/g, '/');

const screens = [
  { url: `file:///${base}`, out: 'screenshots/raw_chart.png' },
  { url: `file:///${base}?tab=settings`, out: 'screenshots/raw_settings.png' },
  { url: `file:///${base}?tab=library`, out: 'screenshots/raw_library.png' }
];

for (const s of screens) {
  const outPath = path.join(__dirname, s.out);
  console.log(`Rendering ${s.url} -> ${s.out}`);
  const cmd = `"${edge}" --headless=new --screenshot="${outPath}" --window-size=1280,814 --virtual-time-budget=3000 --hide-scrollbars "${s.url}"`;
  execSync(cmd, { stdio: 'inherit' });
  if (fs.existsSync(outPath)) {
    console.log(`[OK] Rendered ${s.out}: ${fs.statSync(outPath).size} bytes`);
  } else {
    console.error(`[FAIL] ${s.out}`);
  }
}


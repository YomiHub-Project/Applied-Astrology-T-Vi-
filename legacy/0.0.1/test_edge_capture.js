const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const htmlPath = path.join(__dirname, 'index.html').replace(/\\/g, '/');
const fileUrl = `file:///${htmlPath}`;
const outPath = path.join(__dirname, 'screenshots', 'test_edge_raw.png');

console.log('Rendering via Edge:', fileUrl);
const cmd = `"${edge}" --headless=new --screenshot="${outPath}" --window-size=1280,820 --virtual-time-budget=3000 --hide-scrollbars "${fileUrl}"`;
execSync(cmd, { stdio: 'inherit' });

if (fs.existsSync(outPath)) {
    console.log('Success! Output file size:', fs.statSync(outPath).size, 'bytes');
} else {
    console.error('Failed to generate screenshot');
}


const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const rootDir = __dirname.replace(/\\/g, '/');

const tasks = [
  {
    html: `file:///${rootDir}/windows_window_mockup.html`,
    out: path.join(__dirname, 'screenshots', 'test_windows_window.png'),
    w: 1280,
    h: 850
  },
  {
    html: `file:///${rootDir}/windows_settings_mockup.html`,
    out: path.join(__dirname, 'screenshots', 'test_windows_settings.png'),
    w: 1280,
    h: 850
  },
  {
    html: `file:///${rootDir}/windows_desktop_mockup.html`,
    out: path.join(__dirname, 'screenshots', 'test_windows_desktop.png'),
    w: 1920,
    h: 1080
  }
];

console.log('=== Generating High-Fidelity Windows Screenshots ===');

for (const t of tasks) {
  console.log(`\nRendering ${t.html} -> ${path.basename(t.out)} (${t.w}x${t.h})`);
  const cmd = `"${edge}" --headless=new --screenshot="${t.out}" --window-size=${t.w},${t.h} --virtual-time-budget=3500 --hide-scrollbars "${t.html}"`;
  try {
    execSync(cmd, { stdio: 'inherit' });
    if (fs.existsSync(t.out)) {
      const sz = fs.statSync(t.out).size;
      console.log(`[SUCCESS] ${path.basename(t.out)} generated: ${(sz / 1024).toFixed(1)} KB`);
    } else {
      console.error(`[FAIL] ${t.out} not found.`);
    }
  } catch (err) {
    console.error(`Error rendering ${t.out}:`, err.message);
  }
}

console.log('\n=== Verifying All Screenshots in screenshots/ ===');
const dir = path.join(__dirname, 'screenshots');
for (const file of fs.readdirSync(dir)) {
  const stat = fs.statSync(path.join(dir, file));
  console.log(`- ${file}: ${(stat.size / 1024).toFixed(1)} KB (${stat.mtime.toLocaleTimeString()})`);
}


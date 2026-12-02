const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const srcDir = 'd:\\A.I Project\\A.I Project - Tử Vi Ứng Dụng';
const targetRepo = 'D:\\A.I Project\\A.I Project - Applied Astrology (Tử Vi Ứng Dụng)\\Applied Astrology (Tử Vi)\\Applied Astrology (Tử Vi)';

// Copy README.md
fs.copyFileSync(path.join(srcDir, 'README.md'), path.join(targetRepo, 'README.md'));
console.log('README.md copied.');

// Check status
const status = execSync('git status', { cwd: targetRepo, encoding: 'utf8' });
console.log(status);


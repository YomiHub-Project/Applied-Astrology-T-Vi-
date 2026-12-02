const fs = require('fs');
const path = require('path');

const targetRepo = 'D:\\A.I Project\\A.I Project - Applied Astrology (Tử Vi Ứng Dụng)\\Applied Astrology (Tử Vi)\\Applied Astrology (Tử Vi)';
const readmePath = path.join(targetRepo, 'README.md');
console.log('README content:');
console.log(fs.readFileSync(readmePath, 'utf8'));


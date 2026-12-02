const fs = require('fs');
const path = require('path');

const targetRepo = 'D:\\A.I Project\\A.I Project - Applied Astrology (Tử Vi Ứng Dụng)\\Applied Astrology (Tử Vi)\\Applied Astrology (Tử Vi)';
const gitattrPath = path.join(targetRepo, '.gitattributes');
if (fs.existsSync(gitattrPath)) {
    console.log('.gitattributes content:');
    console.log(fs.readFileSync(gitattrPath, 'utf8'));
} else {
    console.log('No .gitattributes');
}


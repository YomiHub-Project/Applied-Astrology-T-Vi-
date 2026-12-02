const fs = require('fs');
const path = require('path');

const targetRepo = 'D:\\A.I Project\\A.I Project - Applied Astrology (Tử Vi Ứng Dụng)\\Applied Astrology (Tử Vi)\\Applied Astrology (Tử Vi)';
const gitattrPath = path.join(targetRepo, '.gitattributes');

const gitattrContent = `# Auto detect text files and perform LF normalization
* text=auto

# Binary files
*.apk binary
*.exe binary
*.appxbundle binary
*.zip binary
*.png binary
*.ico binary
*.idsig binary
*.jks binary
`;

fs.writeFileSync(gitattrPath, gitattrContent, 'utf8');
console.log('Updated .gitattributes successfully.');


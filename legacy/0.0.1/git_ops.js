const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const targetRepo = 'D:\\A.I Project\\A.I Project - Applied Astrology (Tử Vi Ứng Dụng)\\Applied Astrology (Tử Vi)\\Applied Astrology (Tử Vi)';

function runGit(cmd) {
    console.log(`> git ${cmd}`);
    const out = execSync(`git ${cmd}`, { cwd: targetRepo, encoding: 'utf8' });
    console.log(out);
    return out;
}

console.log('--- Repo Directory Listing ---');
console.log(fs.readdirSync(targetRepo));

console.log('\n--- Git Log ---');
runGit('log -n 5 --oneline');

console.log('\n--- Git Remote ---');
runGit('remote -v');


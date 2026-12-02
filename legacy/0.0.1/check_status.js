const { execSync } = require('child_process');

const targetRepo = 'D:\\A.I Project\\A.I Project - Applied Astrology (Tử Vi Ứng Dụng)\\Applied Astrology (Tử Vi)\\Applied Astrology (Tử Vi)';

function runGit(cmd) {
    console.log(`> git ${cmd}`);
    const out = execSync(`git ${cmd}`, { cwd: targetRepo, encoding: 'utf8' });
    console.log(out);
    return out;
}

runGit('status');


const { execSync } = require('child_process');

const targetRepo = 'D:\\A.I Project\\A.I Project - Applied Astrology (Tử Vi Ứng Dụng)\\Applied Astrology (Tử Vi)\\Applied Astrology (Tử Vi)';

function runGit(cmd) {
    console.log(`> git ${cmd}`);
    const out = execSync(`git ${cmd}`, { cwd: targetRepo, encoding: 'utf8' });
    console.log(out);
    return out;
}

console.log('=== Staging all files ===');
runGit('add .');

console.log('=== Git Status after Staging ===');
runGit('status');

console.log('=== Committing changes ===');
const commitMsg = `feat: release Applied Astrology (Tử Vi Ứng Dụng) v0.0.1 for Android and Windows

- Modernize original Flash SWF (Bửu Đình) to cross-platform app
- Support Android 6.0+ (ARM64, ARM32, x86_64 split APKs)
- Support Windows 7+ (Portable zip, Setup exe, AppxBundle)
- Core astrological calculation engine (tuvi_engine.js) with 14 main stars, minors, 12 palaces, Triệt/Tuần, Đại vận
- Extracted and categorized 18,305 Buu Dinh commentary entries
- AI Astrological Assistant & Reader mode
- Multilingual i18n support (19 languages)
- Custom astrological vector/raster logo (Bát Quái, Thái Cực, 12 Cung, Sao Tử Vi)
- Full physical device verification on Samsung Galaxy Note 9 & Windows Desktop
- Comprehensive TECHNICAL_UPDATE_NOTES.md and SHA-256 checksums`;

// Write commit message to file to avoid shell escaping issues
const fs = require('fs');
const path = require('path');
const msgFile = path.join(targetRepo, '.commit_msg.tmp');
fs.writeFileSync(msgFile, commitMsg, 'utf8');

runGit(`commit -F .commit_msg.tmp`);
if (fs.existsSync(msgFile)) fs.unlinkSync(msgFile);

console.log('=== Git Log after Commit ===');
runGit('log -n 2 --stat');

console.log('=== Pushing to origin main ===');
try {
    const pushOutput = execSync('git push origin main', { cwd: targetRepo, encoding: 'utf8' });
    console.log('Push output:\n', pushOutput);
} catch (err) {
    console.error('Push error:\n', err.stdout || err.stderr || err.message);
}


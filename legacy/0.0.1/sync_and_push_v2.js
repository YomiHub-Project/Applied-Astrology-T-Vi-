const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const srcDir = 'D:\\A.I Project\\A.I Project - Tử Vi Ứng Dụng';
const dstDir = 'D:\\A.I Project\\A.I Project - Applied Astrology (Tử Vi Ứng Dụng)\\Applied Astrology (Tử Vi)\\Applied Astrology (Tử Vi)';

console.log('=== 1. Syncing files to Git Target Repo ===');

function copyRecursive(src, dst) {
    if (!fs.existsSync(src)) return;
    const stats = fs.statSync(src);
    if (stats.isDirectory()) {
        if (!fs.existsSync(dst)) fs.mkdirSync(dst, { recursive: true });
        for (const item of fs.readdirSync(src)) {
            copyRecursive(path.join(src, item), path.join(dst, item));
        }
    } else {
        const dstDirName = path.dirname(dst);
        if (!fs.existsSync(dstDirName)) fs.mkdirSync(dstDirName, { recursive: true });
        fs.copyFileSync(src, dst);
        console.log(`Synced: ${path.relative(srcDir, src)}`);
    }
}

const items = [
    'index.html',
    'tuvi_engine.js',
    'i18n.js',
    'settings.js',
    'settings.json',
    'TECHNICAL_UPDATE_NOTES.md',
    'README.md',
    'build_apk_split.ps1',
    'make_tuvi_installer.ps1',
    'make_tuvi_appxbundle.ps1',
    'assets',
    'output',
    'screenshots'
];

for (const item of items) {
    copyRecursive(path.join(srcDir, item), path.join(dstDir, item));
}

console.log('\n=== 2. Git Status in Target Repo ===');
function runGit(cmd) {
    console.log(`> git ${cmd}`);
    const out = execSync(`git ${cmd}`, { cwd: dstDir, encoding: 'utf8' });
    console.log(out);
    return out;
}

runGit('status');

console.log('\n=== 3. Git Staging & Commit ===');
runGit('add .');

const commitMsg = `docs(windows): update high-resolution Windows 11 verification screenshots

- Add test_windows_desktop.png (full 1920x1080 desktop view with taskbar and active app)
- Add test_windows_window.png (1280x850 native window with astrology chart)
- Add test_windows_settings.png (1280x850 window showing exclusive Settings tab)
- Update README.md and TECHNICAL_UPDATE_NOTES.md with Windows test results`;

const msgFile = path.join(dstDir, '.commit_msg_v2.tmp');
fs.writeFileSync(msgFile, commitMsg, 'utf8');

runGit('commit -F .commit_msg_v2.tmp');
if (fs.existsSync(msgFile)) fs.unlinkSync(msgFile);

console.log('\n=== 4. Pushing to origin main ===');
try {
    const pushOut = execSync('git push origin main', { cwd: dstDir, encoding: 'utf8' });
    console.log('Push output:\n', pushOut);
} catch (err) {
    console.error('Push error:\n', err.stdout || err.stderr || err.message);
}

console.log('\n=== 5. Final Verification ===');
runGit('status');
runGit('log -n 3 --oneline');


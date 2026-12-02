const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const srcDir = __dirname;
// Locate destination by finding directory containing .git
const parentBase = 'D:\\A.I Project';
const parentEntries = fs.readdirSync(parentBase);
console.log('Parent entries:', parentEntries);

let dstDir = null;
for (const entry of parentEntries) {
    if (entry.includes('Applied Astrology')) {
        const fullCandidate = path.join(parentBase, entry);
        // Look inside
        if (fs.existsSync(fullCandidate)) {
            const subs = fs.readdirSync(fullCandidate);
            console.log(`Inside ${entry}:`, subs);
            for (const sub of subs) {
                const subPath = path.join(fullCandidate, sub);
                if (fs.statSync(subPath).isDirectory()) {
                    const subSubs = fs.readdirSync(subPath);
                    for (const s of subSubs) {
                        const candidateGit = path.join(subPath, s, '.git');
                        if (fs.existsSync(candidateGit)) {
                            dstDir = path.join(subPath, s);
                            break;
                        }
                    }
                    if (!dstDir && fs.existsSync(path.join(subPath, '.git'))) {
                        dstDir = subPath;
                    }
                }
            }
        }
    }
}

console.log('Found Git Target Repo:', dstDir);

if (!dstDir) {
    console.error('Could not find target git repo!');
    process.exit(1);
}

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
        console.log(`Copied: ${path.relative(srcDir, src)} -> ${path.relative(dstDir, dst)}`);
    }
}

// Files & directories to sync
const itemsToSync = [
    'index.html',
    'tuvi_engine.js',
    'i18n.js',
    'TECHNICAL_UPDATE_NOTES.md',
    'AppliedAstrology.exe',
    'AppxManifest.xml',
    'build_apk_split.ps1',
    'make_tuvi_installer.ps1',
    'make_tuvi_appxbundle.ps1',
    'assets',
    'output',
    'screenshots'
];

for (const item of itemsToSync) {
    copyRecursive(path.join(srcDir, item), path.join(dstDir, item));
}

console.log('Sync completed successfully.');

// Now run git status in dstDir
try {
    const gitStatus = execSync('git status', { cwd: dstDir, encoding: 'utf8' });
    console.log('=== Git Status in Target Repo ===\n', gitStatus);
} catch (err) {
    console.error('Git error:', err);
}


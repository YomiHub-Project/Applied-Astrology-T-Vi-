const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = __dirname;
const portableDir = path.join(rootDir, 'build', 'windows-portable');
const outDir = path.join(rootDir, 'output', '0.0.1');

if (!fs.existsSync(portableDir)) fs.mkdirSync(portableDir, { recursive: true });
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

console.log('=== 1. Updating Windows Portable Directory ===');
const filesToCopy = [
    'index.html',
    'tuvi_engine.js',
    'i18n.js',
    'settings.js',
    'settings.json',
    'AppliedAstrology.exe',
    'buudinh_tuvi_database.json'
];

for (const file of filesToCopy) {
    const src = path.join(rootDir, file);
    const dst = path.join(portableDir, file);
    if (fs.existsSync(src)) {
        fs.copyFileSync(src, dst);
        console.log(`Copied: ${file}`);
    }
}

// Copy assets
const portableAssets = path.join(portableDir, 'assets');
if (!fs.existsSync(portableAssets)) fs.mkdirSync(portableAssets, { recursive: true });
const srcAssets = path.join(rootDir, 'assets');
for (const item of fs.readdirSync(srcAssets)) {
    fs.copyFileSync(path.join(srcAssets, item), path.join(portableAssets, item));
}
console.log('Copied all assets to portable build.');

console.log('=== 2. Creating Portable ZIP ===');
const zipFile = path.join(outDir, 'AppliedAstrology-0.0.1-windows-x64.zip');
if (fs.existsSync(zipFile)) fs.unlinkSync(zipFile);

// Use PowerShell to zip cleanly
const zipCmd = `powershell -Command "Add-Type -AssemblyName System.IO.Compression.FileSystem; [System.IO.Compression.ZipFile]::CreateFromDirectory('${portableDir}', '${zipFile}')"`;
execSync(zipCmd, { encoding: 'utf8' });
console.log(`Portable ZIP created: ${zipFile} (${(fs.statSync(zipFile).size / 1024 / 1024).toFixed(2)} MB)`);

console.log('=== 3. Building Setup Installer (.exe) ===');
execSync(`powershell -ExecutionPolicy Bypass -File "${path.join(rootDir, 'make_tuvi_installer.ps1')}"`, { encoding: 'utf8' });

console.log('=== 4. Building AppxBundle (.appxbundle) ===');
execSync(`powershell -ExecutionPolicy Bypass -File "${path.join(rootDir, 'make_tuvi_appxbundle.ps1')}"`, { encoding: 'utf8' });

console.log('=== 5. Recalculating SHA-256 Checksums ===');
const crypto = require('crypto');
const packages = [
    'AppliedAstrology-0.0.1-arm64-v8a.apk',
    'AppliedAstrology-0.0.1-armeabi-v7a.apk',
    'AppliedAstrology-0.0.1-x86_64.apk',
    'AppliedAstrology-0.0.1-windows-x64.zip',
    'AppliedAstrology-0.0.1-windows-x64-Setup.exe',
    'AppliedAstrology-0.0.1-windows-x64.appxbundle'
];

let sumLines = [];
for (const pkg of packages) {
    const pkgPath = path.join(outDir, pkg);
    if (fs.existsSync(pkgPath)) {
        const hash = crypto.createHash('sha256').update(fs.readFileSync(pkgPath)).digest('hex');
        sumLines.push(`${hash} *${pkg}`);
        console.log(`${pkg}: ${hash}`);
    }
}

fs.writeFileSync(path.join(outDir, 'SHA256SUMS-0.0.1.txt'), sumLines.join('\n') + '\n', 'utf8');
console.log('SHA256SUMS-0.0.1.txt updated successfully.');


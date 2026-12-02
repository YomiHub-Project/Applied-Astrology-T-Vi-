const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const adb = 'C:\\Users\\<user>\\AppData\\Local\\Android\\Sdk\\platform-tools\\adb.exe';
const apk = path.join(__dirname, 'output', '0.0.1', 'AppliedAstrology-0.0.1-arm64-v8a.apk');
const screenshotsDir = path.join(__dirname, 'screenshots');

function runAdb(cmd) {
    console.log(`> adb ${cmd}`);
    try {
        const out = execSync(`"${adb}" ${cmd}`, { encoding: 'utf8' });
        console.log(out.trim());
        return out;
    } catch (e) {
        console.error(`ADB error: ${e.message}`);
        return null;
    }
}

console.log('=== 1. Checking ADB Devices ===');
runAdb('devices');

console.log('=== 2. Installing Updated arm64-v8a APK ===');
runAdb(`install -r -d "${apk}"`);

console.log('=== 3. Launching App ===');
runAdb('shell am force-stop com.visicons.appliedastrology');
runAdb('shell am start -n com.visicons.appliedastrology/.MainActivity');

console.log('Waiting 4s for app to render...');
execSync('powershell -Command "Start-Sleep -Seconds 4"');

console.log('=== 4. Capture Main Chart Tab (Header Clean, No Settings) ===');
runAdb('shell screencap -p /sdcard/tuvi_tab1.png');
runAdb(`pull /sdcard/tuvi_tab1.png "${path.join(screenshotsDir, 'test_android_note9.png')}"`);

console.log('=== 5. Navigate to Tab 5 (Cài Đặt) ===');
// Tab bar is around y=240. Swipe left to reveal Tab 5
runAdb('shell input swipe 1300 240 100 240 300');
execSync('powershell -Command "Start-Sleep -Milliseconds 600"');
// Tap Cài Đặt (rightmost tab)
runAdb('shell input tap 1250 240');
execSync('powershell -Command "Start-Sleep -Seconds 2"');

console.log('=== 6. Capture Settings Tab ===');
runAdb('shell screencap -p /sdcard/tuvi_settings.png');
runAdb(`pull /sdcard/tuvi_settings.png "${path.join(screenshotsDir, 'test_android_settings.png')}"`);

console.log('=== 7. Navigate to Tab 2 (Kho Sách) ===');
// Swipe right to return to start of tabs
runAdb('shell input swipe 100 240 1300 240 300');
execSync('powershell -Command "Start-Sleep -Milliseconds 600"');
// Tap Kho Sách (Tab 2)
runAdb('shell input tap 460 240');
execSync('powershell -Command "Start-Sleep -Seconds 2"');

console.log('=== 8. Capture Library Tab ===');
runAdb('shell screencap -p /sdcard/tuvi_library.png');
runAdb(`pull /sdcard/tuvi_library.png "${path.join(screenshotsDir, 'test_android_library.png')}"`);

console.log('=== 9. Navigate to Tab 3 (Trợ Lý AI) ===');
// Tap Trợ Lý AI (Tab 3)
runAdb('shell input tap 850 240');
execSync('powershell -Command "Start-Sleep -Seconds 2"');

console.log('=== 10. Capture AI Tab ===');
runAdb('shell screencap -p /sdcard/tuvi_ai.png');
runAdb(`pull /sdcard/tuvi_ai.png "${path.join(screenshotsDir, 'test_android_ai.png')}"`);

console.log('=== 11. Run Windows Desktop Capture ===');
try {
    execSync('powershell -ExecutionPolicy Bypass -File ".\\capture_windows_v2.ps1"', { encoding: 'utf8', stdio: 'inherit' });
} catch (e) {
    console.error('Windows capture error:', e.message);
}

console.log('=== Full Verification & Capture Complete! ===');


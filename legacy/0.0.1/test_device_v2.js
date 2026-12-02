const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const adb = 'C:\\Users\\<user>\\AppData\\Local\\Android\\Sdk\\platform-tools\\adb.exe';
const apk = path.join(__dirname, 'output', '0.0.1', 'AppliedAstrology-0.0.1-arm64-v8a.apk');
const screenshotsDir = path.join(__dirname, 'screenshots');

function runAdb(cmd) {
    console.log(`> adb ${cmd}`);
    const out = execSync(`"${adb}" ${cmd}`, { encoding: 'utf8' });
    console.log(out);
    return out;
}

console.log('=== Checking Device ===');
runAdb('devices');

console.log('=== Installing APK ===');
runAdb(`install -r -d "${apk}"`);

console.log('=== Launching Activity ===');
runAdb('shell am force-stop com.visicons.appliedastrology');
runAdb('shell am start -n com.visicons.appliedastrology/.MainActivity');

console.log('Waiting 4s for UI render...');
execSync('powershell -Command "Start-Sleep -Seconds 4"');

console.log('=== Capturing Main Chart Screen ===');
runAdb('shell screencap -p /sdcard/tuvi_v2_chart.png');
runAdb(`pull /sdcard/tuvi_v2_chart.png "${path.join(screenshotsDir, 'test_android_note9.png')}"`);

// Click on Settings tab/modal
console.log('=== Opening Settings Modal via Key/Touch or Test ===');
// Tap near Settings tab (right top or tab 5)
// Galaxy Note 9 resolution is 1080x2220 or 1440x2960. Tab 5 is near x=1000, y=180
runAdb('shell input tap 1000 130'); // tap Settings icon in header
execSync('powershell -Command "Start-Sleep -Seconds 2"');
runAdb('shell screencap -p /sdcard/tuvi_v2_settings.png');
runAdb(`pull /sdcard/tuvi_v2_settings.png "${path.join(screenshotsDir, 'test_android_settings.png')}"`);

// Tap Library Tab (Tab 2: ~300, 180)
runAdb('shell input tap 900 300'); // close modal or tap backdrop
runAdb('shell input tap 360 210'); // tap Library tab
execSync('powershell -Command "Start-Sleep -Seconds 2"');
runAdb('shell screencap -p /sdcard/tuvi_v2_library.png');
runAdb(`pull /sdcard/tuvi_v2_library.png "${path.join(screenshotsDir, 'test_android_library.png')}"`);

// Tap AI Tab (Tab 3: ~600, 210)
runAdb('shell input tap 600 210');
execSync('powershell -Command "Start-Sleep -Seconds 2"');
runAdb('shell screencap -p /sdcard/tuvi_v2_ai.png');
runAdb(`pull /sdcard/tuvi_v2_ai.png "${path.join(screenshotsDir, 'test_android_ai.png')}"`);

console.log('All screenshots captured and pulled successfully!');


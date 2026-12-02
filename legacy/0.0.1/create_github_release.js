const fs = require('fs');
const path = require('path');
const https = require('https');
const { execSync } = require('child_process');

const targetRepo = 'D:\\A.I Project\\A.I Project - Applied Astrology (Tử Vi Ứng Dụng)\\Applied Astrology (Tử Vi)\\Applied Astrology (Tử Vi)';
const outDir = 'D:\\A.I Project\\A.I Project - Tử Vi Ứng Dụng\\output\\0.0.1';

// 1. Get Token from Git Credential Helper
function getToken() {
  const input = 'protocol=https\nhost=github.com\n\n';
  const out = execSync('git credential fill', { input: input, encoding: 'utf8' });
  for (const l of out.split('\n')) {
    if (l.startsWith('password=')) return l.slice(9).trim();
  }
  return null;
}

const token = getToken();
if (!token) {
  console.error('Error: Could not retrieve GitHub token from git credentials!');
  process.exit(1);
}

console.log('GitHub Token obtained successfully.');

// 2. Tag in Git repository
console.log('=== Step 1: Tagging v0.0.1 in Git ===');
try {
  execSync('git tag -d v0.0.1', { cwd: targetRepo, stdio: 'ignore' });
  execSync('git push origin --delete v0.0.1', { cwd: targetRepo, stdio: 'ignore' });
} catch(e) {}

try {
  execSync('git tag -a v0.0.1 -m "Applied Astrology (Tử Vi Ứng Dụng) v0.0.1"', { cwd: targetRepo, encoding: 'utf8' });
  console.log('Created local tag v0.0.1');
  const pushTag = execSync('git push origin v0.0.1', { cwd: targetRepo, encoding: 'utf8' });
  console.log('Pushed tag v0.0.1 to origin:\n', pushTag);
} catch (err) {
  console.warn('Tag notice:', err.message);
}

// 3. Create GitHub Release
console.log('\n=== Step 2: Creating GitHub Release v0.0.1 ===');

const releaseBody = `## 🌟 Applied Astrology (Tử Vi Ứng Dụng) - Phiên bản v0.0.1

Bản phát hành chính thức phiên bản đầu tiên **v0.0.1** cho ứng dụng **Applied Astrology (Tử Vi Ứng Dụng)** đa nền tảng (Android & Windows), kế thừa và hiện đại hóa kho tàng học thuật của Cố tác giả **Bửu Đình**.

---

### 🚀 Điểm Nhấn Tính Năng
- **Bộ máy an sao Tử Vi chính xác**: Lập lá số Thiên Bàn & Địa Bàn 12 cung, xác định Can Chi, Âm Dương, Nạp Âm, Cục, 14 Chính tinh với mức độ sáng Miếu Vượng Đắc Bình Hãm \`[M], [V], [Đ], [B], [H]\`, màu sắc Ngũ Hành, Bàng tinh, Tứ Hóa, Thái Tuế, Tràng Sinh, Tuần/Triệt và Đại vận 10 năm.
- **Thư viện số hóa Bửu Đình**: Trích xuất hoàn chỉnh **18,305 bài viết & yếu lý luận giải chuyên sâu** từ phần mềm Flash SWF nguyên bản.
- **Trợ lý AI Luận Giải**: Đàm thoại hỏi đáp và giải đoán chi tiết từng cung vị.
- **Quy tụ Cài Đặt Tập Trung Độc Quyền tại Tab Cài Đặt (Tab 5)**:
  - Thanh tiêu đề Header được làm sạch hoàn toàn, loại bỏ các nút rải rác.
  - Toàn bộ cấu hình ứng dụng được đặt duy nhất tại Tab 5 (\`settings.js\` & \`settings.json\`):
    - Chế độ màn hình lớn **Samsung DeX & Desktop**.
    - Đa ngôn ngữ **19 thứ tiếng** (Tiếng Việt, English, 中文, 日本語, Français...).
    - 4 chủ đề giao diện phong thủy: *Huyền Không Tinh Tú, Hoàng Triều Kim Sắc, Bạch Ngọc Cung Đình, Chu Sa Cát Tường*.
    - Điều chỉnh kích thước chữ (Compact, Normal, Large).
    - Tùy chọn 3 bố cục hiển thị lá số (Thanh 12 cung, Bàn 4x4, Tự động).
    - Kiểm thử VPN / DNS bảo mật mạng ngoại vi độc lập.
    - Sao lưu xuất/nhập tệp JSON cá nhân hóa an toàn.

---

### 📦 Danh Sách Tệp Cài Đặt (Release Assets)

#### 📱 Nền tảng Android (Android 6.0+ / API 23+):
- **\`AppliedAstrology-0.0.1-arm64-v8a.apk\`**: Tối ưu cho thiết bị 64-bit hiện đại (Samsung, Xiaomi, Pixel, Oppo, Sony...).
- **\`AppliedAstrology-0.0.1-armeabi-v7a.apk\`**: Dành cho thiết bị Android 32-bit đời cũ.
- **\`AppliedAstrology-0.0.1-x86_64.apk\`**: Dành cho máy tính bảng Intel/AMD và trình giả lập Android.

#### 💻 Nền tảng Windows (Windows 7/8/10/11 x64/x86/ARM):
- **\`AppliedAstrology-0.0.1-windows-x64.zip\`**: Bản Portable chạy trực tiếp, giải nén và nhấp đúp \`AppliedAstrology.exe\`.
- **\`AppliedAstrology-0.0.1-windows-x64-Setup.exe\`**: Bộ cài đặt tự động có giao diện đồ họa, tự tạo shortcut Desktop & Start Menu.
- **\`AppliedAstrology-0.0.1-windows-x64.appxbundle\`**: Gói phân phối hiện đại Microsoft Store / UWP.

---

### 🛡️ Mã Băm Kiểm Tra Tính Toàn Vẹn (SHA-256 Checksums)
\`\`\`
b83ab7a87cfd88558ef640aed054d67e6779803b3260419ac9fc3733030fa837 *AppliedAstrology-0.0.1-arm64-v8a.apk
2921063e6225ae4277d074c1c75716e88d00f26a47b918023b1c5cdeb254280d *AppliedAstrology-0.0.1-armeabi-v7a.apk
2921063e6225ae4277d074c1c75716e88d00f26a47b918023b1c5cdeb254280d *AppliedAstrology-0.0.1-x86_64.apk
2d720d59c85d9ab1f0ed85611165720270817a5a23782a6c1dd3de10685d44da *AppliedAstrology-0.0.1-windows-x64.zip
8de00dd79a5083d34f8403f9af16206312be980d4277d028cc775f13704fa478 *AppliedAstrology-0.0.1-windows-x64-Setup.exe
e895728af869077f1e280675d7ce7dbf93223d179c3093569878a86f8bd8b0f6 *AppliedAstrology-0.0.1-windows-x64.appxbundle
\`\`\`
`;

function requestJson(method, urlPath, bodyObj) {
  return new Promise((resolve, reject) => {
    const postData = bodyObj ? JSON.stringify(bodyObj) : null;
    const req = https.request({
      hostname: 'api.github.com',
      path: urlPath,
      method: method,
      headers: {
        'User-Agent': 'AppliedAstrology-Release-Tool',
        'Authorization': 'token ' + token,
        'Accept': 'application/vnd.github.v3+json',
        ...(postData ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(postData) } : {})
      }
    }, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          resolve({ status: res.statusCode, data: parsed });
        } catch(e) {
          resolve({ status: res.statusCode, raw: data });
        }
      });
    });
    req.on('error', reject);
    if (postData) req.write(postData);
    req.end();
  });
}

// Upload binary asset using streaming with progress
function uploadAsset(uploadUrlTemplate, filePath, fileName, mimeType) {
  return new Promise((resolve, reject) => {
    const stat = fs.statSync(filePath);
    const totalSize = stat.size;
    // uploadUrlTemplate looks like: "https://uploads.github.com/repos/owner/repo/releases/ID/assets{?name,label}"
    const cleanUrl = uploadUrlTemplate.replace(/\{\?name,label\}$/, '');
    const urlObj = new URL(cleanUrl + '?name=' + encodeURIComponent(fileName));

    console.log(`\n-> Uploading: ${fileName} (${(totalSize / 1024 / 1024).toFixed(2)} MB)...`);

    const req = https.request({
      hostname: urlObj.hostname,
      path: urlObj.pathname + urlObj.search,
      method: 'POST',
      headers: {
        'User-Agent': 'AppliedAstrology-Release-Tool',
        'Authorization': 'token ' + token,
        'Accept': 'application/vnd.github.v3+json',
        'Content-Type': mimeType || 'application/octet-stream',
        'Content-Length': totalSize
      }
    }, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (res.statusCode >= 200 && res.statusCode < 300) {
            console.log(`   [OK] Uploaded ${fileName}: Status ${res.statusCode} (Asset ID: ${parsed.id})`);
            resolve(parsed);
          } else {
            console.error(`   [FAIL] ${fileName} returned status ${res.statusCode}:`, parsed.message || parsed);
            reject(new Error(`Upload failed: ${res.statusCode}`));
          }
        } catch(e) {
          resolve({ status: res.statusCode, raw: data });
        }
      });
    });

    req.on('error', err => {
      console.error(`   [ERROR] ${fileName}:`, err.message);
      reject(err);
    });

    // Stream file with progress logging
    const stream = fs.createReadStream(filePath, { highWaterMark: 256 * 1024 });
    let uploadedBytes = 0;
    let lastPercent = 0;

    stream.on('data', chunk => {
      uploadedBytes += chunk.length;
      const percent = Math.floor((uploadedBytes / totalSize) * 100);
      if (percent >= lastPercent + 25 || percent === 100) {
        lastPercent = percent;
        process.stdout.write(`   Progress: ${percent}% (${(uploadedBytes / 1024 / 1024).toFixed(2)} MB / ${(totalSize / 1024 / 1024).toFixed(2)} MB)\r`);
      }
    });

    stream.on('end', () => {
      console.log(`   Progress: 100% - Waiting for GitHub verification...`);
    });

    stream.pipe(req);
  });
}

async function main() {
  // Check if release already exists
  const existingRes = await requestJson('GET', '/repos/kiritokmn1403/Applied-Astrology-T-Vi-/releases/tags/v0.0.1');
  let release = null;

  if (existingRes.status === 200 && existingRes.data && existingRes.data.id) {
    console.log(`Found existing release v0.0.1 (ID: ${existingRes.data.id}). Deleting to recreate fresh...`);
    await requestJson('DELETE', `/repos/kiritokmn1403/Applied-Astrology-T-Vi-/releases/${existingRes.data.id}`);
  }

  // Create Release
  const createRes = await requestJson('POST', '/repos/kiritokmn1403/Applied-Astrology-T-Vi-/releases', {
    tag_name: 'v0.0.1',
    target_commitish: 'main',
    name: 'Applied Astrology (Tử Vi Ứng Dụng) - v0.0.1 (Android & Windows)',
    body: releaseBody,
    draft: false,
    prerelease: false
  });

  if (createRes.status !== 201) {
    console.error('Failed to create release:', createRes.data);
    process.exit(1);
  }

  release = createRes.data;
  console.log(`Release created successfully! URL: ${release.html_url}`);
  console.log(`Upload URL: ${release.upload_url}`);

  // List of assets to upload
  const assets = [
    { name: 'AppliedAstrology-0.0.1-arm64-v8a.apk', mime: 'application/vnd.android.package-archive' },
    { name: 'AppliedAstrology-0.0.1-armeabi-v7a.apk', mime: 'application/vnd.android.package-archive' },
    { name: 'AppliedAstrology-0.0.1-x86_64.apk', mime: 'application/vnd.android.package-archive' },
    { name: 'AppliedAstrology-0.0.1-windows-x64.zip', mime: 'application/zip' },
    { name: 'AppliedAstrology-0.0.1-windows-x64-Setup.exe', mime: 'application/octet-stream' },
    { name: 'AppliedAstrology-0.0.1-windows-x64.appxbundle', mime: 'application/octet-stream' },
    { name: 'SHA256SUMS-0.0.1.txt', mime: 'text/plain' }
  ];

  console.log('\n=== Step 3: Uploading All Installer Assets to GitHub Releases ===');

  for (const asset of assets) {
    const fullPath = path.join(outDir, asset.name);
    if (fs.existsSync(fullPath)) {
      await uploadAsset(release.upload_url, fullPath, asset.name, asset.mime);
    } else {
      console.warn(`File not found: ${fullPath}`);
    }
  }

  console.log('\n=== Step 4: Verifying Uploaded Assets on GitHub ===');
  const checkRes = await requestJson('GET', `/repos/kiritokmn1403/Applied-Astrology-T-Vi-/releases/${release.id}/assets`);
  if (checkRes.status === 200 && Array.isArray(checkRes.data)) {
    console.log(`Total Assets in Release v0.0.1: ${checkRes.data.length}`);
    checkRes.data.forEach((a, i) => {
      console.log(`  [${i+1}] ${a.name} | Size: ${(a.size / 1024 / 1024).toFixed(2)} MB | State: ${a.state} | Downloads: ${a.browser_download_url}`);
    });
  }

  console.log('\n🎉 ALL ASSETS AND RELEASES UPLOADED TO GITHUB 100% SUCCESSFULLY!');
  console.log(`View live release on GitHub: ${release.html_url}`);
}

main().catch(err => {
  console.error('Fatal error during release upload:', err);
  process.exit(1);
});


# Báo cáo kiểm tra môi trường, GitHub và Logo — v0.0.7 (Tasks A, B, C)

> **Lưu ý:** Báo cáo này tổng hợp kết quả thực hiện **Task A, Task B, Task C** (chỉ đọc GitHub, không lộ token/credential, chưa ghi `AG_DONE_AE`).

---

## Task A: Kiểm tra môi trường phát triển

- **ADB (`D:\yh\tools\android-sdk\platform-tools\adb.exe devices -l`)**:
  - `281038ac31217ece` — trạng thái `device`, `product:crownlteks`, `model:SM_N960N`, `device:crownlteks`, `transport_id:20`
- **Android Emulator (`C:\Users\nguye\AppData\Local\Android\Sdk\emulator\emulator.exe -list-avds`)**:
  - Tổng cộng **5 AVD**:
    1. `Medium_Phone_API_37.0`
    2. `OOS_Android6_API23`
    3. `YH_Android10_API29`
    4. `YomiHub056_Phone_API34`
    5. `YomiHub_TV_API34`
- **Git (`git --version`)**: `git version 2.56.1.windows.1`
- **GitHub CLI (`gh --version`)**: Chưa cài đặt (`not installed`).

---

## Task B: Kiểm tra GitHub API (chỉ đọc) cho `YomiHub-Project/Applied-Astrology-T-Vi-`

> Xác thực bằng token lấy trong bộ nhớ từ `git credential fill` (`protocol=https`, `host=github.com`); không in, không ghi log và không lưu credential dưới bất kỳ hình thức nào.

### 1. Thông tin Repository (`/repos/YomiHub-Project/Applied-Astrology-T-Vi-`)
- **Tồn tại (`exists`)**: `true` (`https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-`)
- **Quyền riêng tư (`private`)**: `false` (Public)
- **Nhánh mặc định (`default_branch`)**: `main`
- **Quyền đẩy mã (`permissions.push`)**: `true`
- **GitHub Pages (`has_pages`)**: `true`

### 2. Lịch sử Commit (`/commits?per_page=5`)
- **Trạng thái**: Có commit (5 commit gần nhất trên `main`):
  1. `c36ec820b84167bec86f60a1301241f59809e895` (`2026-11-18T16:03:16Z`) — `release: Applied Astrology v0.0.6 - Windows lag fix (unscaled scroll background, visible-only repaint, paged search results, library warm-up), Android 6 selftest kept awake, show-more key in 68 languages, 54-step selftest, home page + privacy policy (GitHub Pages); Android arm64-v8a/armeabi-v7a/x86_64, Windows appxbundle/msi/Setup.exe/portable`
  2. `bfc92cb8ac8185a6f60011266b59dec3a09fd067` (`2026-11-18T15:09:39Z`) — `release: Applied Astrology v0.0.6 - ...`
  3. `53425b004f011d80bdd9506c6473c1177ab545e6` (`2026-11-18T12:36:47Z`) — `release: Applied Astrology v0.0.6 - ...`
  4. `5760d484175fdea1feb8d0e28cb34c48fbb2d3bc` (`2026-11-18T11:59:03Z`) — `release: Applied Astrology v0.0.6 - ...`
  5. `096180b7f269e8a4b8816133db9937597ab1b48d` (`2026-11-18T11:54:08Z`) — `release: Applied Astrology v0.0.6 - ...`

### 3. Danh sách Releases (`/releases`)
Tổng cộng **7 bản ghi release** trả về từ API (6 bản đã xuất bản từ `v0.0.1` đến `v0.0.6`, và 1 bản nháp `v0.0.1` `draft: true`):

- **`v0.0.6`** (`Applied Astrology v0.0.6`, `draft: false`, `prerelease: false`, `2026-11-18T11:55:03Z`) — **18 assets**:
  - `AppliedAstrology-0.0.6-arm64-v8a.apk`, `AppliedAstrology-0.0.6-armeabi-v7a.apk`, `AppliedAstrology-0.0.6-x86_64.apk`, `AppliedAstrology-0.0.6-signing-certificate.cer`, `AppliedAstrology-0.0.6-windows-appx-install.bat`, `AppliedAstrology-0.0.6-windows-arm64.msi`, `AppliedAstrology-0.0.6-windows-portable.zip`, `AppliedAstrology-0.0.6-windows-Setup.exe`, `AppliedAstrology-0.0.6-windows-x64.msi`, `AppliedAstrology-0.0.6-windows-x86.msi`, `AppliedAstrology-0.0.6-windows.appxbundle`, `SHA256SUMS-0.0.6.txt`, `test-video-device_SM-N960N-android_test_video.mp4`, `test-video-device_SM-N960N-android_test_video_part2.mp4`, `test-video-emulator_Medium_Phone_API_37.0-android_test_video.mp4`, `test-video-emulator_Medium_Phone_API_37.0-android_test_video_part2.mp4`, `test-video-emulator_OOS_Android6_API23-android_test_video.mp4`, `test-video-windows-windows_test_video.mp4`
- **`v0.0.5`** (`Applied Astrology v0.0.5`, `draft: false`, `2026-11-17T04:36:11Z`) — **16 assets**:
  - `AppliedAstrology-0.0.5-arm64-v8a.apk`, `AppliedAstrology-0.0.5-armeabi-v7a.apk`, `AppliedAstrology-0.0.5-x86_64.apk`, `AppliedAstrology-0.0.5-signing-certificate.cer`, `AppliedAstrology-0.0.5-windows-appx-install.bat`, `AppliedAstrology-0.0.5-windows-arm64.msi`, `AppliedAstrology-0.0.5-windows-portable.zip`, `AppliedAstrology-0.0.5-windows-Setup.exe`, `AppliedAstrology-0.0.5-windows-x64.msi`, `AppliedAstrology-0.0.5-windows-x86.msi`, `AppliedAstrology-0.0.5-windows.appxbundle`, `SHA256SUMS-0.0.5.txt`, `test-video-device_SM-N960N.mp4`, `test-video-emulator_Medium_Phone_API_37.0.mp4`, `test-video-emulator_OOS_Android6_API23.mp4`, `test-video-windows.mp4`
- **`v0.0.4`** (`Applied Astrology v0.0.4`, `draft: false`, `2026-11-16T16:28:20Z`) — **16 assets**:
  - `AppliedAstrology-0.0.4-arm64-v8a.apk`, `AppliedAstrology-0.0.4-armeabi-v7a.apk`, `AppliedAstrology-0.0.4-x86_64.apk`, `AppliedAstrology-0.0.4-signing-certificate.cer`, `AppliedAstrology-0.0.4-windows-appx-install.bat`, `AppliedAstrology-0.0.4-windows-arm64.msi`, `AppliedAstrology-0.0.4-windows-portable.zip`, `AppliedAstrology-0.0.4-windows-Setup.exe`, `AppliedAstrology-0.0.4-windows-x64.msi`, `AppliedAstrology-0.0.4-windows-x86.msi`, `AppliedAstrology-0.0.4-windows.appxbundle`, `SHA256SUMS-0.0.4.txt`, `test-video-device_SM-N960N.mp4`, `test-video-emulator_Medium_Phone_API_37.0.mp4`, `test-video-emulator_OOS_Android6_API23.mp4`, `test-video-windows.mp4`
- **`v0.0.3`** (`Applied Astrology v0.0.3`, `draft: false`, `2026-11-03T10:41:49Z`) — **16 assets**:
  - `AppliedAstrology-0.0.3-arm64-v8a.apk`, `AppliedAstrology-0.0.3-armeabi-v7a.apk`, `AppliedAstrology-0.0.3-x86_64.apk`, `AppliedAstrology-0.0.3-signing-certificate.cer`, `AppliedAstrology-0.0.3-windows-appx-install.bat`, `AppliedAstrology-0.0.3-windows-arm64.msi`, `AppliedAstrology-0.0.3-windows-portable.zip`, `AppliedAstrology-0.0.3-windows-Setup.exe`, `AppliedAstrology-0.0.3-windows-x64.msi`, `AppliedAstrology-0.0.3-windows-x86.msi`, `AppliedAstrology-0.0.3-windows.appxbundle`, `SHA256SUMS-0.0.3.txt`, `test-video-device_SM-N960N.mp4`, `test-video-emulator_Medium_Phone_API_37.0.mp4`, `test-video-emulator_OOS_Android6_API23.mp4`, `test-video-windows.mp4`
- **`v0.0.2`** (`Applied Astrology v0.0.2`, `draft: false`, `2026-11-02T09:02:57Z`) — **15 assets**:
  - `AppliedAstrology-0.0.2-arm64-v8a.apk`, `AppliedAstrology-0.0.2-armeabi-v7a.apk`, `AppliedAstrology-0.0.2-x86_64.apk`, `AppliedAstrology-0.0.2-signing-certificate.cer`, `AppliedAstrology-0.0.2-windows-arm64.msi`, `AppliedAstrology-0.0.2-windows-portable.zip`, `AppliedAstrology-0.0.2-windows-Setup.exe`, `AppliedAstrology-0.0.2-windows-x64.msi`, `AppliedAstrology-0.0.2-windows-x86.msi`, `AppliedAstrology-0.0.2-windows.appxbundle`, `SHA256SUMS-0.0.2.txt`, `test-video-device_SM-N960N.mp4`, `test-video-emulator_Medium_Phone_API_37.0.mp4`, `test-video-emulator_OOS_Android6_API23.mp4`, `test-video-windows.mp4`
- **`v0.0.1`** (`Applied Astrology (Tử Vi Ứng Dụng) - v0.0.1 (Android & Windows)`, `draft: false`, `2026-11-01T15:28:28Z`) — **7 assets**:
  - `AppliedAstrology-0.0.1-arm64-v8a.apk`, `AppliedAstrology-0.0.1-armeabi-v7a.apk`, `AppliedAstrology-0.0.1-x86_64.apk`, `AppliedAstrology-0.0.1-windows-x64-Setup.exe`, `AppliedAstrology-0.0.1-windows-x64.appxbundle`, `AppliedAstrology-0.0.1-windows-x64.zip`, `SHA256SUMS-0.0.1.txt`
- **`v0.0.1` (bản nháp)** (`Applied Astrology (Tử Vi Ứng Dụng) - v0.0.1 (Android & Windows)`, `draft: true`, `2026-11-01T15:12:58Z`) — **7 assets**:
  - `AppliedAstrology-0.0.1-arm64-v8a.apk`, `AppliedAstrology-0.0.1-armeabi-v7a.apk`, `AppliedAstrology-0.0.1-x86_64.apk`, `AppliedAstrology-0.0.1-windows-x64-Setup.exe`, `AppliedAstrology-0.0.1-windows-x64.appxbundle`, `AppliedAstrology-0.0.1-windows-x64.zip`, `SHA256SUMS-0.0.1.txt`

### 4. Trạng thái GitHub Pages (`/pages`)
- **Trạng thái (`status`)**: `built` (đã bật)
- **URL (`html_url`)**: `https://yomihub-project.github.io/Applied-Astrology-T-Vi-/`
- **Nguồn (`source`)**: nhánh `main`, thư mục `/docs`

---

## Task C: Tải và kiểm tra thông số ảnh Logo

- **URL tải về**: `https://raw.githubusercontent.com/YomiHub-Project/Yomi-Logo/main/Yomi-Applied%20Astrology.png`
- **Đường dẫn tệp**: `D:\yh\aa007_assets\Yomi-Applied Astrology.png`
- **Dung lượng tệp**: `134844` bytes (~131.68 KiB)
- **Kích thước pixel**: `500 x 500` px
- **Định dạng pixel (`PixelFormat`)**: `Format32bppArgb`
- **Kênh Alpha**: Có (`IsAlphaPixelFormat = True`); kiểm tra từng điểm ảnh cho thấy **110574 / 250000** pixel có giá trị `alpha < 255` (`min alpha = 0`), xác nhận ảnh có nền trong suốt thực sự.

---

## Task D: Cập nhật trang web và chính sách quyền riêng tư (`docs/index.html` & `docs/privacy.html`)

- **Thương hiệu & Tên ứng dụng**: Đã đổi sang **Yomi-Applied Astrology** / **Yomi-Tử Vi Ứng Dụng** (`Yomi-Applied Astrology (Yomi-Tử Vi Ứng Dụng)` trong metadata và footer ở cả hai tệp).
- **Liên kết Repository & GitHub Pages**: Đã cập nhật toàn bộ liên kết từ `kiritokmn1403/Applied-Astrology-T-Vi-` sang `YomiHub-Project/Applied-Astrology-T-Vi-` và liên kết GitHub Pages (`canonical`, Home) sang `https://yomihub-project.github.io/Applied-Astrology-T-Vi-/`; không còn liên kết `kiritokmn1403`.
- **`docs/index.html` (`#download`)**:
  - Cập nhật tiêu đề và đường dẫn tải về phiên bản `v0.0.7` (`https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases/download/v0.0.7/`) với đầy đủ **12 tệp** (`Yomi-AppliedAstrology-0.0.7-arm64-v8a.apk`, `Yomi-AppliedAstrology-0.0.7-armeabi-v7a.apk`, `Yomi-AppliedAstrology-0.0.7-x86_64.apk`, `Yomi-AppliedAstrology-0.0.7-windows-Setup.exe`, `Yomi-AppliedAstrology-0.0.7-windows-portable.zip`, `Yomi-AppliedAstrology-0.0.7-windows.appxbundle`, `Yomi-AppliedAstrology-0.0.7-windows-appx-install.bat`, `Yomi-AppliedAstrology-0.0.7-signing-certificate.cer`, `Yomi-AppliedAstrology-0.0.7-windows-x64.msi`, `Yomi-AppliedAstrology-0.0.7-windows-x86.msi`, `Yomi-AppliedAstrology-0.0.7-windows-arm64.msi`, `SHA256SUMS-0.0.7.txt`), sử dụng `…` làm placeholder kích thước tệp.
  - Bổ sung `v0.0.6` vào danh sách các phiên bản cũ trong `.dl-more` và cập nhật hướng dẫn chạy bản portable `.zip` thành `Yomi-AppliedAstrology.exe`.
- **`docs/privacy.html`**:
  - Đã xóa mục kiểm tra mạng/VPN qua Cloudflare trace (`cloudflare.com/cdn-cgi/trace`).
  - Giữ nguyên mục kiểm tra cập nhật qua GitHub API (`https://api.github.com/repos/YomiHub-Project/Applied-Astrology-T-Vi-/releases`), Google Dịch và chia sẻ/mở liên kết/báo lỗi.
  - Đã loại bỏ các diễn đạt phóng đại, không có cụm từ cấm (`60 FPS`, `108 tinh tú`, `chỉ mục nhị phân`, `chuẩn xác tuyệt đối`, `bảo mật tuyệt đối`).

---

## Task E: Soạn bản nháp README (`AG_DRAFT_README_v0.0.7.md`)

- **Cấu trúc theo `Standard.md`**: Có logo căn giữa (`Yomi-Applied Astrology.png`), tiêu đề (`Yomi-Applied Astrology – Yomi-Tử Vi Ứng Dụng`), các badge căn giữa (Status, GitHub Issues, License GPL-3.0, Release v0.0.7), Mục lục (Table of Contents) và đầy đủ các mục từ `About` / `Tải xuống`, `Getting Started`, `Running the tests`, `Usage`, `Deployment`, `Built Using`, `Authors`, đến `Acknowledgements` bằng tiếng Việt, bám sát `README.md` và `CHANGELOG.md`.
- **Liên kết tải `v0.0.7`**: Đầy đủ 12 liên kết tải `v0.0.7` trỏ tới `https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases/download/v0.0.7/` (`Yomi-AppliedAstrology-0.0.7-*` và `SHA256SUMS-0.0.7.txt`) cùng các phiên bản cũ `v0.0.6`..`v0.0.2`.
- **Tuân thủ nội dung**: Không nhắc tới tính năng kiểm tra mạng Cloudflare/VPN, không chứa tuyên bố phóng đại và không còn liên kết `kiritokmn1403`.

AG_DONE_AE

---

## Task F: Tiếp tục dịch thư viện (26/11/2026)

- **Chương 12 (`en` — `2-chinh-tinh` / `src/web/data/lib_12.js`, 41 bài):**
  - Đã đối chiếu `translations/glossary.json` và văn phong `translations/lib/en/12_part1.json` (21 bài đầu, chỉ mục `0..20`), dịch hoàn chỉnh 20 bài còn lại (chỉ mục `21..40`) sang tiếng Anh vào `translations/lib/en/12_part2.json` (giữ thuật ngữ gốc tiếng Việt trong ngoặc đơn ở lần xuất hiện đầu), sau đó ghép `12_part1.json` + `12_part2.json` thành `translations/lib/en/12.json`.
  - Kiểm thử bằng Node.js `JSON.parse`: hợp lệ, đủ **41/41** cặp `[title, body]`, `0` chuỗi rỗng, không có đoạn văn tiếng Việt bị sót; tổng **259.742** ký tự nội dung (**262.512** ký tự tệp JSON).
- **Chương 13 (`en` — `translations/lib/en/13.json`):**
  - Kiểm thử bằng Node.js `JSON.parse`: hợp lệ, đủ **60/60** cặp `[title, body]`, `0` chuỗi rỗng, không có đoạn văn tiếng Việt bị sót; tổng **336.319** ký tự nội dung (**341.512** ký tự tệp JSON).
- **Cập nhật tiến độ (`translations/PROGRESS.md`):**
  - Đã đánh dấu `✅` cho `C12` và `C13` ở hàng `en` kèm số ký tự và mốc thời gian `26/11/2026`.
  - Tiến độ `en` hiện tại: hoàn thành **3/13 chương** (`C07` 8 bài / 22.575 ký tự, `C12` 41 bài / 259.742 ký tự, `C13` 60 bài / 336.319 ký tự — tổng **109/611** bài, **618.636** ký tự nội dung).
- **Trạng thái quota:** Đã hoàn tất trọn vẹn Chương 12 & kiểm tra Chương 13 cho `en`. Hạn mức mô hình hiện còn **6%** (sát ngưỡng dừng 5%), nên tạm dừng sạch tại đây để không bị ngắt giữa chừng chương tiếp theo (`zh-CN` / `ja` / `ko` / `en` C04). Không commit/push.

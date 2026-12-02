<p align="center">
  <a href="https://yomihub-project.github.io/Yomi-Website/applied-astrology/" rel="noopener">
    <img width="160" height="160" src="assets/logo_512.png" alt="Yomi-Applied Astrology logo">
  </a>
</p>

<h3 align="center">Yomi-Applied Astrology – Yomi-Tử Vi Ứng Dụng</h3>

<div align="center">

[![Status](https://img.shields.io/badge/status-active-success.svg)](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-)
[![Release](https://img.shields.io/badge/release-v0.0.7-blue.svg)](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases/tag/v0.0.7)
[![Platforms](https://img.shields.io/badge/platform-Android%206.0%2B%20%7C%20Windows%207%20SP1%2B-informational.svg)](#download)
[![GitHub Issues](https://img.shields.io/github/issues/YomiHub-Project/Applied-Astrology-T-Vi-.svg)](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/issues)
[![License](https://img.shields.io/badge/license-GPL--3.0-blue.svg)](LICENSE)

</div>

---

<p align="center"> Ứng dụng native, mã nguồn mở để lập và luận giải lá số Tử Vi theo phương pháp của tác giả Bửu Đình, kèm lịch Âm Dương Việt Nam – cho Android 6.0+ và Windows 7 SP1+.
    <br>
</p>

## 🌐 Website <a name = "website"></a>

| Trang | GitHub Pages (Việt/Anh, nút đổi ngôn ngữ) | WordPress – Tiếng Việt | WordPress – English |
|---|---|---|---|
| 🏠 Trang Chủ | [index.html](https://yomihub-project.github.io/Yomi-Website/applied-astrology/) | [tu-vi-ung-dung](https://yomihubproject.wordpress.com/tu-vi-ung-dung/) | [applied-astrology](https://yomihubproject.wordpress.com/applied-astrology/) |
| ⬇️ Tải Xuống | [download.html](https://yomihub-project.github.io/Yomi-Website/applied-astrology/download.html) | [tai-xuong](https://yomihubproject.wordpress.com/tu-vi-ung-dung/tai-xuong/) | [download](https://yomihubproject.wordpress.com/applied-astrology/download/) |
| 📖 Hướng Dẫn Sử Dụng | [guide.html](https://yomihub-project.github.io/Yomi-Website/applied-astrology/guide.html) | [huong-dan](https://yomihubproject.wordpress.com/tu-vi-ung-dung/huong-dan/) | [guide](https://yomihubproject.wordpress.com/applied-astrology/guide/) |
| 🔒 Chính Sách Quyền Riêng Tư | [privacy.html](https://yomihub-project.github.io/Yomi-Website/applied-astrology/privacy.html) | [chinh-sach-quyen-rieng-tu](https://yomihubproject.wordpress.com/tu-vi-ung-dung/chinh-sach-quyen-rieng-tu/) | [privacy](https://yomihubproject.wordpress.com/applied-astrology/privacy/) |

- Mã nguồn website: repo [YomiHub-Project/Yomi-Website](https://github.com/YomiHub-Project/Yomi-Website), thư mục `applied-astrology/`; bản WordPress sinh từ đó bằng `tools/wp_inline_aa.py` (cùng giao diện, mỗi trang một bản Việt và một bản Anh).
- Từ 27/11/2026 website không còn nằm trong repo này; địa chỉ cũ `https://yomihub-project.github.io/Applied-Astrology-T-Vi-/` (kể cả `#download`) tự chuyển hướng sang trang mới.

## 📝 Mục lục

- [Website](#website)
- [Giới thiệu](#about)
- [Tải về – v0.0.7](#download)
- [Bắt đầu (build từ mã nguồn)](#getting_started)
- [Kiểm thử](#tests)
- [Tính năng & cách dùng](#usage)
- [Phát hành](#deployment)
- [Công nghệ sử dụng](#built_using)
- [Tác giả](#authors)
- [Ghi nhận & giấy phép](#acknowledgement)

## 🧐 Giới thiệu <a name = "about"></a>

**Yomi-Applied Astrology (Yomi-Tử Vi Ứng Dụng)** lập và luận giải lá số Tử Vi theo phương pháp của tác giả **Bửu Đình**, kèm **lịch Âm Dương Việt Nam** (GMT+7). Nội dung được khôi phục từ phần mềm Flash gốc *Tử Vi Ứng Dụng – Bửu Đình.swf* (phát hành 6/2021).

Đây là ứng dụng **native** độc lập:
- **Android 6.0 trở lên**: Java Views + NDK (`libaacore.so`), không AndroidX, không WebView.
- **Windows 7 SP1 trở lên**: C# WinForms + GDI+ (.NET Framework 4.5+), không WebView2/IE.
- Lõi tính toán Java và C# giống hệt nhau, được đối chiếu với engine JS gốc ở mỗi lần build.
- Hoạt động ngoại tuyến; kết nối mạng duy nhất app tự thực hiện là kiểm tra cập nhật trên GitHub (xem [Chính sách quyền riêng tư](https://yomihub-project.github.io/Yomi-Website/applied-astrology/privacy.html)).

### Có gì mới ở v0.0.7
- **Đổi tên thành Yomi-Applied Astrology** (Yomi-Tử Vi Ứng Dụng) trên đủ 68 ngôn ngữ, nhãn ứng dụng Android, tiêu đề cửa sổ, bộ cài và mục Apps & features.
- **Logo Yomi mới** (từ [YomiHub-Project/Yomi-Logo](https://github.com/YomiHub-Project/Yomi-Logo)): vẽ vector trong ứng dụng; biểu tượng Android, `.ico` Windows (16–256 px) và ảnh appx sinh tự động bằng `tools/make_icons_v7.py`.
- **Chuyển repo sang [YomiHub-Project/Applied-Astrology-T-Vi-](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-)**: kiểm tra cập nhật, báo lỗi, Trang chủ và mục About đều trỏ về repo mới. Tên tệp cài đặt có tiền tố `Yomi-`; mã gói `com.appliedastrology.tuvi` và dữ liệu giữ nguyên nên cài đè không mất hồ sơ.
- **Gỡ thẻ "Mạng & VPN"** (kiểm tra Cloudflare trace / IP / VPN) khỏi Cài Đặt – ứng dụng không còn công cụ mạng nào.
- **Windows: sửa lỗi cửa sổ hẹp bị cắt** – dưới 720 px, phần phải của thanh tiêu đề, thanh tab và hộp thoại từng bị cắt mất; nay bố cục theo đúng kích thước cửa sổ và tự chuyển sang thanh tab phía dưới.
- **Setup.exe**: lối tắt mang tên mới, tự dọn lối tắt "Applied Astrology" của bản cũ; thư mục cài giữ nguyên để nâng cấp tại chỗ.
- **Tự kiểm thử 56 bước**: thêm kiểm tra vùng an toàn (thanh trạng thái/điều hướng không che nội dung) và kiểm tra tên Yomi-/repo mới.
- **Sắp xếp lại thư mục**: script các bản cũ → `build_scripts/archive/`, nhật ký tiến độ và báo cáo tác nhân → `reports/`.

Chi tiết từng bản: [`CHANGELOG.md`](CHANGELOG.md) · kỹ thuật: [`TECHNICAL_UPDATE_NOTES.md`](TECHNICAL_UPDATE_NOTES.md).

## ⬇️ Tải về – v0.0.7 <a name = "download"></a>

Trang phát hành: [Releases v0.0.7](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases/tag/v0.0.7) · thư mục [`output/0.0.7`](output/0.0.7) · [Trang Tải Xuống](https://yomihub-project.github.io/Yomi-Website/applied-astrology/download.html) (bảng chọn bản phù hợp, cách kiểm tra SHA-256) · [Hướng dẫn cài đặt](https://yomihub-project.github.io/Yomi-Website/applied-astrology/guide.html#cai-dat).

| Nền tảng | Tệp (dung lượng) | Ghi chú |
|---|---|---|
| Android 6.0+ (ARM 64-bit) | [`Yomi-AppliedAstrology-0.0.7-arm64-v8a.apk`](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases/download/v0.0.7/Yomi-AppliedAstrology-0.0.7-arm64-v8a.apk) (2,71 MB) | Phần lớn điện thoại – **khuyên dùng** |
| Android 6.0+ (ARM 32-bit) | [`Yomi-AppliedAstrology-0.0.7-armeabi-v7a.apk`](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases/download/v0.0.7/Yomi-AppliedAstrology-0.0.7-armeabi-v7a.apk) (2,71 MB) | Máy cũ / máy giá rẻ |
| Android 6.0+ (x86_64) | [`Yomi-AppliedAstrology-0.0.7-x86_64.apk`](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases/download/v0.0.7/Yomi-AppliedAstrology-0.0.7-x86_64.apk) (2,71 MB) | Emulator, Chromebook, máy Intel |
| Windows 7 SP1 → 11 (x86/x64/ARM64) | [`Yomi-AppliedAstrology-0.0.7-windows-Setup.exe`](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases/download/v0.0.7/Yomi-AppliedAstrology-0.0.7-windows-Setup.exe) (2,68 MB) | **Bộ cài .exe** (khuyên dùng): cài cho người dùng hiện tại, không cần quyền Admin, có trình gỡ |
| Windows 7 SP1 → 11 | [`Yomi-AppliedAstrology-0.0.7-windows-portable.zip`](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases/download/v0.0.7/Yomi-AppliedAstrology-0.0.7-windows-portable.zip) (2,61 MB) | **Bản portable**: giải nén rồi chạy `AppliedAstrology.exe`, không cần cài |
| Windows 10/11 (x86/x64/ARM64) | [`Yomi-AppliedAstrology-0.0.7-windows.appxbundle`](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases/download/v0.0.7/Yomi-AppliedAstrology-0.0.7-windows.appxbundle) (9,18 MB) | **Gói .appxbundle**: tải cùng [`Yomi-AppliedAstrology-0.0.7-windows-appx-install.bat`](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases/download/v0.0.7/Yomi-AppliedAstrology-0.0.7-windows-appx-install.bat) (1,7 KB) và [`Yomi-AppliedAstrology-0.0.7-signing-certificate.cer`](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases/download/v0.0.7/Yomi-AppliedAstrology-0.0.7-signing-certificate.cer) (794 B) vào một thư mục rồi chạy tệp `.bat` (tự xin quyền Admin, cài chứng chỉ rồi cài gói) |
| Windows 7 SP1 → 11 (x64) | [`Yomi-AppliedAstrology-0.0.7-windows-x64.msi`](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases/download/v0.0.7/Yomi-AppliedAstrology-0.0.7-windows-x64.msi) (2,16 MB) | Windows Installer 64-bit |
| Windows 7 SP1 → 11 (x86) | [`Yomi-AppliedAstrology-0.0.7-windows-x86.msi`](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases/download/v0.0.7/Yomi-AppliedAstrology-0.0.7-windows-x86.msi) (2,16 MB) | Windows Installer 32-bit |
| Windows 10/11 (ARM64) | [`Yomi-AppliedAstrology-0.0.7-windows-arm64.msi`](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases/download/v0.0.7/Yomi-AppliedAstrology-0.0.7-windows-arm64.msi) (2,13 MB) | Windows Installer ARM64 |
| Kiểm tra toàn vẹn | [`SHA256SUMS-0.0.7.txt`](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases/download/v0.0.7/SHA256SUMS-0.0.7.txt) (1,2 KB) | SHA-256 của mọi tệp |

**Đã cài bản cũ (0.0.6 trở về trước)?**
- Cài đè trực tiếp (cùng khóa ký, cùng mã gói); hồ sơ, đánh dấu và cài đặt được giữ nguyên.
- Hoặc vào *Cài Đặt › Giới thiệu ứng dụng › Cập nhật* để app tự tải và cài (repo cũ được GitHub chuyển hướng sang repo mới).

**Lưu ý Windows:**
- Bản ARM64 (MSI arm64, appxbundle) dành cho Windows 10/11 trên ARM; Windows 7 chỉ có x86/x64.
- Cần .NET Framework 4.5 trở lên (Windows 8/10/11 có sẵn; Windows 7 SP1 cần cài thêm nếu chưa có).
- Bộ cài ký bằng chứng chỉ tự tạo nên SmartScreen có thể cảnh báo: bấm *More info › Run anyway*.

**Bản cũ:** [v0.0.6](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases/tag/v0.0.6) · [v0.0.5](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases/tag/v0.0.5) · [v0.0.4](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases/tag/v0.0.4) · [v0.0.3](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases/tag/v0.0.3) · [v0.0.2](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases/tag/v0.0.2) · [tất cả](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases)

## 🏁 Bắt đầu (build từ mã nguồn) <a name = "getting_started"></a>

Phần này dành cho người muốn tự build. Người dùng thông thường chỉ cần [tải tệp cài đặt](#download).

### Yêu cầu

Dự án **không** dùng Gradle, NuGet hay WebView2 SDK. Cần có trên Windows:

```
JDK 17
Android SDK: build-tools, platform 35, NDK, emulator, platform-tools (adb)
Visual Studio 2022 Build Tools (trình biên dịch C# Roslyn) + .NET Framework 4.x
Windows SDK (makeappx, signtool)
WiX Toolset 3.14 (tạo .msi)
Node.js (sinh dữ liệu dùng chung, đối chiếu engine JS, nén zopfli)
ffmpeg (ghi video kiểm thử)
```

### Cài đặt & build

1. Tải mã nguồn:

```bat
git clone https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-.git
cd Applied-Astrology-T-Vi-
```

2. Cấu trúc thư mục:

```text
src/android/        App Android native (Java Views, không AndroidX/WebView) + jni/aacore.c (tìm kiếm NDK) + certs/
src/windows/        App Windows native (C# WinForms + GDI+, .NET 4.5) + Setup.cs + mẫu AppX
src/web/            Dữ liệu gốc (thư viện, 68 ngôn ngữ) và engine JS chuẩn để đối chiếu
assets/             Logo Yomi (nguồn PNG, SVG vector, PNG các cỡ, app_icon.ico)
tools/              build_native_data.js, i18n_v4…v7, make_icons_v7.py, tests/, zip_recompress.js + zopfli
docs/               RELEASE_NOTES_<ver>.md; index.html + privacy.html chỉ còn là trang chuyển hướng sang website mới
translations/       Bản dịch thư viện Bửu Đình (đang làm dần, xem translations/PROGRESS.md)
build_scripts/      archive/: script các bản cũ (0.0.2 → 0.0.6)
legacy/0.0.1/       Mã nguồn bản 0.0.1 (WebView, lưu trữ để tham khảo)
reports/            work_progress/ (nhật ký tiến độ), antigravity/ (báo cáo tác nhân)
test_reports/<ver>/ Báo cáo kiểm thử: TEST_REPORT.md, all_results.json, ảnh chụp, videos/ (video kiểm thử),
                    crosscheck/ (đối chiếu JS/Java/C#), portable_runs/ (log các lần chạy portable)
test_reports/0.0.7_round1/, 0.0.7_windows_retest/  Lượt kiểm thử 1 và lượt chạy lại Windows của 0.0.7
test_reports/build_logs/  Log build + kiểm thử của mọi bản (0.0.2 → 0.0.7)
output/<ver>/       Tệp cài đặt của từng bản
A.I Brain - Second Brain/  Kiến trúc, quy trình, bài học – bắt buộc đọc trước khi làm việc
```

3. Build bằng các tệp `.bat` ở thư mục gốc (double-click hoặc chạy trong cmd):

```bat
BUILD_ONLY_v0.0.7.bat    REM biên dịch + đối chiếu chéo + đóng gói (~6–9 phút)
BUILD_TEST_v0.0.7.bat    REM build + kiểm thử trên emulator, thiết bị USB, Windows (không phát hành)
```

Tệp cài đặt nằm trong `output/0.0.7/`, báo cáo kiểm thử trong `test_reports/0.0.7/`.

## 🔧 Kiểm thử <a name = "tests"></a>

### Đối chiếu lõi native (mỗi lần build)
- JS ↔ Java: 3000 lá số, 4000 ngày âm lịch, 1608 lần đổi Âm→Dương – khớp 100%.
- C# ↔ Java: kết quả trùng từng byte; Liquid Glass C# ↔ Java trùng từng byte.
- Unit test JS: âm lịch 18/18, i18n 68/68 ngôn ngữ, engine khớp SWF gốc 98,18%.

### Tự kiểm thử đầu cuối – 56 bước
Script cài app lên từng thiết bị (Android: cài bản trước rồi cài đè bản mới), chạy selftest 56 bước có quay video và chụp màn hình: lập lá số, âm lịch 1900–2099, 68 ngôn ngữ, Liquid Glass, hiệu năng cuộn/hộp thoại/tab/bộ nhớ, không nạp WebView, phân trang, nạp sẵn thư viện, **vùng an toàn** (55) và **tên Yomi-/repo mới** (56).

| Nền tảng | Lượt 2 (bản phát hành) | Ghi chú |
|---|---|---|
| Samsung Galaxy Note 9 (Android 10, USB) – nâng cấp từ 0.0.6 | **56/56** | khung giật 7,42% → 1,33% |
| Emulator Android 17 (API 37) – nâng cấp từ 0.0.6 | **56/56** | |
| Emulator Android 6.0 (API 23) – nâng cấp từ 0.0.6 | **56/56** | |
| Windows portable / chế độ tương thích Windows 7 | 55/56 / 55/56 | chỉ `46_perf_scroll` (xem dưới) |
| Windows Setup.exe (nâng cấp 0.0.6) / MSI x64 / appxbundle | 55/56 / 55/56 / 55/56 | chỉ `46_perf_scroll` |
| Không nạp WebView2 / IE / trình duyệt | 1/1 | |
| Lối tắt Setup.exe (Yomi- có, cũ đã dọn, Apps & features) | 1/1 | |

**Về `46_perf_scroll` trên Windows** (ngưỡng < 60 ms/khung): các lần đo vượt ngưỡng xảy ra khi máy kiểm thử đang chậm, và **bản 0.0.6 chạy cùng lúc trên cùng máy cũng không đạt**. Cùng máy, cùng lượt: lượt 1 – 0.0.6 37,6 ms ↔ 0.0.7 40,3 ms; lượt 2 – 0.0.6 60,0 ms ↔ 0.0.7 61,4 ms; chạy lại – 0.0.6 64,4 ms ↔ 0.0.7 60,4 / 59,0 ms. Không có hồi quy hiệu năng; ngưỡng được giữ nguyên.

Lượt 1 (trước bản sửa ô Âm lịch): Android 3 cấu hình 56/56; Windows chế độ Win7 / Setup.exe / MSI / appx 56/56, portable 55/56. Chạy lại riêng Windows (cùng tệp phát hành): chế độ Win7 56/56, các gói khác 55/56 (`46_perf_scroll`).

Báo cáo đầy đủ: [`test_reports/0.0.7/TEST_REPORT.md`](test_reports/0.0.7/TEST_REPORT.md). Video kiểm thử đính kèm trong Release.

## 🎈 Tính năng & cách dùng <a name="usage"></a>

📖 Hướng dẫn chi tiết từng bước (cài đặt, lập lá số, Âm lịch, thư viện, luận giải, cài đặt, sao lưu, câu hỏi thường gặp): **[Hướng Dẫn Sử Dụng](https://yomihub-project.github.io/Yomi-Website/applied-astrology/guide.html)** (WordPress: [Tiếng Việt](https://yomihubproject.wordpress.com/tu-vi-ung-dung/huong-dan/) · [English](https://yomihubproject.wordpress.com/applied-astrology/guide/)).

- **Lập lá số Tử Vi**: nhập ngày giờ Dương hoặc Âm lịch (có tháng nhuận); 14 chính tinh kèm Miếu/Vượng/Đắc/Bình/Hãm, hơn 70 phụ tinh, Tứ Hóa, Tuần/Triệt, vòng Tràng Sinh/Bác Sĩ/Thái Tuế, đại hạn, tiểu hạn, sao lưu niên, Mệnh chủ/Thân chủ; 6 màu giấy lót nền như phần mềm gốc.
- **Âm Lịch**: lịch tháng Âm Dương, Can Chi, nạp âm, 24 tiết khí, ngày Hoàng đạo/Hắc đạo, 12 Trực, giờ hoàng đạo, ngày lễ; đổi Dương ↔ Âm; tra Lục Thập Hoa Giáp; lập lá số từ một ngày bất kỳ.
- **Thư viện Bửu Đình**: 611 bài nguyên văn trong 13 chương; tìm kiếm có dấu hoặc không dấu, kết quả 40 mục/trang với nút "Xem thêm"; đánh dấu, đọc tiếp, chỉnh cỡ chữ; nút Dịch mở Google Dịch khi đọc ở ngôn ngữ khác tiếng Việt.
- **Trợ lý luận giải ngoại tuyến**: tổng quan, công danh, tài lộc, phu thê, sức khỏe, hạn năm – kèm trích dẫn bài Bửu Đình.
- **Hồ sơ**: lưu nhiều lá số, xuất PNG, mã QR, chia sẻ, in; sao lưu/khôi phục bằng tệp JSON.
- **Liquid Glass**: thanh tiêu đề, thanh tab, hộp thoại kiểu kính lỏng; công tắc Bật/Tắt và các tuỳ chọn trong *Cài Đặt › Liquid Glass*.
- **Giới thiệu & cập nhật**: kiểm tra bản mới trên GitHub Releases, tự tải và cài (Android: trình cài hệ thống; Windows: Setup.exe/MSI/portable/appx); nhật ký, báo lỗi qua GitHub Issues, giấy phép.
- **Tuỳ biến**: 68 ngôn ngữ (đổi ngay trong app, hỗ trợ RTL), 4 chủ đề, 4 cỡ chữ, 3 bố cục lá số, chế độ màn hình lớn / Samsung DeX.
- **Vùng an toàn**: Android 15+ tràn viền vẫn tránh thanh trạng thái, thanh điều hướng, tai thỏ và bàn phím; Windows cửa sổ hẹp tự chuyển bố cục.

## 🚀 Phát hành <a name = "deployment"></a>

`build_release_0.0.7.ps1` thực hiện toàn bộ quy trình (log trong `build_logs/`):
1. Sinh dữ liệu dùng chung (`tools/build_native_data.js`), unit test, đối chiếu chéo JS/Java/C#.
2. Android: javac → d8 → clang (3 ABI) → aapt2 → nén zopfli → zipalign → apksigner.
3. Windows: csc → portable.zip → Setup.exe (ký) → appxbundle (x86/x64/arm64) → MSI x86/x64/arm64 (WiX) → `SHA256SUMS-<ver>.txt`.
4. Kiểm thử trên thiết bị USB, emulator Android mới nhất và Android 6.0, Windows (portable, chế độ tương thích Windows 7, Setup.exe nâng cấp, MSI, appx).
5. `PUBLISH_v0.0.7.bat`: git commit/push → GitHub Release (tải lên + xác minh SHA-256 từng tệp) → mục About trỏ về website.
6. Website (làm riêng, không nằm trong script): sửa `applied-astrology/download.html` trong repo Yomi-Website (phiên bản, tên tệp, dung lượng, bản cũ), chạy `python3 tools/wp_inline_aa.py . wp-export/applied-astrology`, push repo đó rồi cập nhật 8 trang WordPress.

```bat
BUILD_v0.0.7.bat      REM build + kiểm thử + phát hành
PUBLISH_v0.0.7.bat    REM chỉ phát hành (khi đã kiểm thử xong)
```

## ⛏️ Công nghệ sử dụng <a name = "built_using"></a>

- **Android**: Java Views + NDK C (`libaacore.so`), minSdk 23, targetSdk 35.
- **Windows**: C# WinForms + GDI+ trên .NET Framework 4.5 (Windows 7 SP1+).
- **Build**: PowerShell 5.1, JDK 17, Android SDK/NDK, Roslyn, Windows SDK, WiX 3.14, Node.js, [@gfx/zopfli](https://github.com/gfx/zopfli), ffmpeg, Python (sinh biểu tượng).

## ✍️ Tác giả <a name = "authors"></a>

- **Kiệt** ([@kiritokmn1403](https://github.com/kiritokmn1403)) – chủ dự án.
- **[YomiHub-Project](https://github.com/YomiHub-Project)** – tổ chức quản lý repo và phát hành.
- Phát triển với sự hỗ trợ của Claude và Google Antigravity (quy trình ghi trong `A.I Brain - Second Brain/`).

Xem thêm [danh sách người đóng góp](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/graphs/contributors). Báo lỗi hoặc góp ý tại [GitHub Issues](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/issues).

## 🎉 Ghi nhận & giấy phép <a name = "acknowledgement"></a>

- Mã nguồn ứng dụng: **GPL-3.0** – xem [`LICENSE`](LICENSE).
- Nội dung sách và phương pháp *Tử Vi Ứng Dụng*: © tác giả **Bửu Đình (Tử Vũ)**.
- Âm lịch Việt Nam: thuật toán của **Hồ Ngọc Đức** (miễn phí cho mục đích phi thương mại); giờ hoàng đạo, tiết khí, ngày lễ tham khảo `hochanh/amlich`, `copthuy/amlich`, `wolfhong/LunarCalendar` (MIT).
- Mã QR: [Project Nayuki – QR Code generator](https://github.com/nayuki/QR-Code-generator) (MIT).
- Liquid Glass: tham khảo [archisvaze/liquid-glass](https://github.com/archisvaze/liquid-glass), [rdev/liquid-glass-react](https://github.com/rdev/liquid-glass-react), [dashersw/liquid-glass-js](https://github.com/dashersw/liquid-glass-js) (MIT); cài đặt lại bằng Java/C#.
- Bố cục Giới thiệu, danh sách ngôn ngữ, kiểm tra cập nhật: tham khảo [Aniyomi](https://github.com/aniyomiorg/aniyomi) / Nekoyomi và [Mangayomi](https://github.com/kodjodevf/mangayomi) (Apache-2.0).
- Logo: [YomiHub-Project/Yomi-Logo](https://github.com/YomiHub-Project/Yomi-Logo).
- Build: WiX Toolset 3.14 (MS-RL), @gfx/zopfli (Apache-2.0) – chỉ dùng khi build.

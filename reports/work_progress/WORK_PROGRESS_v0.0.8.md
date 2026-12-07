# Tiến độ làm việc – Yomi-Applied Astrology v0.0.8

Ghi khoảng 5 phút/lần (A.I Brain/02). Tác nhân: Claude (phiên chính, Remote Control trên máy KIRITOKMN_LAP) + Google Antigravity (`/swarm`).

**Mặc định đã chốt với Kiệt (07/12/2026 09:39):**
- Repo: `YomiHub-Project/Applied-Astrology-T-Vi-` (link `kiritokmn1403/…` trong yêu cầu là địa chỉ cũ, GitHub chuyển hướng).
- VPN/công cụ mạng: giữ nguyên đã gỡ (từ 0.0.7), không kiểm thử VPN.
- Dịch thư viện: đóng gói phần đã dịch theo kiểu tải khi cần, bài chưa dịch hiện tiếng Việt; dịch thêm tiếng Anh trong bản này.
- Windows: không có "Windows 7 ARM" – ARM64 chạy Windows 10/11; Win7 dùng x86/x64.
- Sheet "App Feature Set" không có trong tệp Excel → dùng selftest làm danh sách tính năng.

## Claude
| Thời gian | Việc đã làm | Trạng thái |
|---|---|---|
| 07/12/2026 09:46 | Bắt đầu v0.0.8: đọc A.I Brain 00–12, TECHNICAL_UPDATE_NOTES, 2 Google Sheets (Feature Check 9 mục, Creat & Update 8 mục, Update Link), WORK_PROGRESS 0.0.7, tóm tắt của Antigravity; Kiệt xác nhận. Quyền: Antigravity, GitHub Desktop, Cốc Cốc, File Explorer, scrcpy, Notepad, Snipping Tool, clipboard; git push OK. Note 9 kết nối adb | Đang làm |
| 07/12/2026 09:46 | Tạo WORK_PROGRESS_v0.0.8 + công cụ ghi tiến độ D:\yh\aa008_progress.js (Claude/Antigravity, giờ GMT+7); chuẩn bị giao việc /swarm cho Antigravity | Đang làm |
| 07/12/2026 09:50 | Thiết kế bản dịch thư viện tải khi cần: tools/build_lib_packs.js gộp translations/lib (NN, part1/2, part1a/b, part1b_k, sub_k) → translations/packs/<mã>/NN.json (mảng đủ số bài, null = chưa dịch) + index.json (SHA-256). Lần chạy đầu: 67 ngôn ngữ, 78 gói chương, 853 bài, 0 cảnh báo | Đang làm |
| 07/12/2026 09:53 | Android: core/LibTr.java (index 24h, tải + kiểm SHA-256 + cache files/libtr), Library lớp phủ bản dịch (trGet/displayTitle/trFetch), Host.httpBytes, cài đặt libTr (mặc định bật) + nút xóa cache, đọc bài: bản dịch mặc định + nút Xem bản gốc/Xem bản dịch + trạng thái đang tải/chưa có, danh sách chương dùng tiêu đề dịch; Có gì mới theo ngôn ngữ đang chọn | Đang làm |
| 07/12/2026 10:06 | i18n_v8 (8 khoa x 68 ngon ngu) + changelog_v8 (68 ngon ngu) xong; build_native_data: 281 khoa, 0 dien tu en/vi | Đang làm |
| 07/12/2026 10:10 | Selftest 57_lib_translation (Java+C#), nang phien ban 0.0.8, build_release_0.0.8.ps1 + 4 .bat; day goi dich len main (c02bdba, 999 bai, en 8 chuong) | Đang làm |
| 07/12/2026 10:30 | BUILD_ONLY 1 OK (11 tep, 10:30); bat dau BUILD_TEST vong 1 (Note 9, gia lap API 23/37, Windows) · _build: 00_probe_tools RUN_ | Đang làm |
| 07/12/2026 10:41 | BUILD_TEST 1: Note 9 57/57 (57_lib_translation net 816ms, 46 avg 17ms); dang chay gia lap API 37 · _build: 20_android_emulator_and_devices RUN_ | Đang làm |
| 07/12/2026 10:43 | Antigravity het quota (5%) -> Claude nhan viec: ghep lo dich do dang en 01(24)/10(30)/11(14) thanh NN_r0.json, them quy uoc rS vao build_lib_packs; en 396/611 bai; day len main · _build: 20_android_emulator_and_devices RUN_ | Đang làm |
| 07/12/2026 11:06 | BUILD_TEST 1 xong 11:05: Android 3 may 57/57, Windows portable/win7/Setup/MSI/appx 57/57; 46 Windows 35.4ms vs 0.0.7 37.2ms; bat dau vong 2 · _build: 22_test_report OK (xong 11:05)_ | Đang làm |
| 07/12/2026 11:44 | Vong 2 xong 57/57 x8; sua selftest tra lai ngon ngu; vong 3 dang chay; viet RELEASE_NOTES_0.0.8, CHANGELOG, TECHNICAL_UPDATE_NOTES v0.0.8, script cap nhat README · _build: 03_android_build RUN_ | Đang làm |
| 07/12/2026 12:06 | Vong 3: Android 3 may 57/57; gfx Android 6 7.7% la dao dong 2 muc cua emulator (0.0.7 release: 0.16%<->7.72%, 7.85%<->0.16%), khong phai hoi quy; dang chay Windows · _build: 21_windows_tests RUN_ | Đang làm |
| 07/12/2026 12:33 | Windows retest xong: portable/Win7/Setup/MSI/appx đều 57/57, 0.0.7 đối chứng 56/56. Bắt đầu gom tests/test app/0.0.8 và chuẩn bị phát hành. · _build: 22_test_report OK (xong 12:31)_ | Đang làm |
| 07/12/2026 12:47 | Đã gom tests/test app/0.0.8 (2540 tệp, 16 video), xóa thông tin cá nhân, điền README/RELEASE_NOTES/TECHNICAL, lưu trữ script 0.0.7. Bắt đầu PUBLISH. · _build: 22_test_report OK (xong 12:31)_ | Đang làm |
| 07/12/2026 12:51 | PUBLISH đang push (~1 GB, commit release đã tạo 12:48). Trong lúc chờ: cập nhật Yomi-Website (download/index/guide/privacy) và 8 trang wp-export bằng Node (máy không có Python), ghi bài học 0.0.8 vào A.I Brain 03/04/05/09. · _build: 30_git_commit_push RUN_ | Đang làm |
| 07/12/2026 13:01 | Push lên main xong 12:59 (commit 9552cef). Bước tạo Release lỗi: lấy token qua stdin .NET bị git báo 'credential missing protocol field'. Sửa script: đưa dữ liệu cho git credential qua tệp tạm + cmd. Chạy lại PUBLISH. · _build: 32_github_pages_about FAIL (xong 12:59)_ | Đang làm |
| 07/12/2026 13:11 | HOÀN THÀNH: Release v0.0.8 (17 tệp, SHA-256 khớp), website + 8 trang WordPress, tests/test app/0.0.8 trên GitHub, dọn máy (aa007, bản sao vòng 1/2, output/test_reports cũ ẩn bằng sparse-checkout; giữ aa002_keys). · _build: 32_github_pages_about FAIL (xong 13:02)_ | Đang làm |

## Antigravity
| Thời gian | Việc đã làm | Trạng thái |
|---|---|---|
| 07/12/2026 09:50 | Khoi tao swarm dich thu vien v0.0.8: bat dau Dot 1 tieng Anh (chuong 03, 04, 02, 05, 08) | Đang làm |
| 07/12/2026 10:05 | Xong en/04.json (24 bai, 386.669 ky tu); dang dich en-03 (sua), en-02 (17/25), en-05 (20/25), en-08 (51/51); mo en-11 (33 bai). Quota: 70% | Đang làm |
| 07/12/2026 10:09 | Xong en/03.json (21 bai, 399.376 ky tu) + en/08.json (51 bai, 505.600 ky tu); da xong 6/13 chuong en (03,04,07,08,12,13); dang dich en 02, 05, 11, 01, 06. Quota: 54% | Đang làm |
| 07/12/2026 10:12 | Xong en/02.json (25 bai, 548.370 ky tu); da xong 7/13 chuong en (02,03,04,07,08,12,13); dang dich en 05, 11, 01, 06, 10. Quota: 40% · _build: 01b_native_crosscheck RUN_ | Đang làm |
| 07/12/2026 10:17 | Xong en/05.json (25 bai, 666.186 ky tu); da xong 8/13 chuong en (02,03,04,05,07,08,12,13); dang dich en 11, 01, 06, 10 (7 worker). Quota: 22% · _build: 03_android_build RUN_ | Đang làm |
| 07/12/2026 10:21 | Han muc <10% (5%), tam dung ban giao Claude: xong 6 chuong moi en (02,03,04,05,06,08; tong 9/13 en = 328/611 bai); dang do en-11 (14/33), en-01 (24/41), en-10 (30/100); con en-09 va Viec 2 · _build: 06_windows_layouts RUN_ | Tam dung |

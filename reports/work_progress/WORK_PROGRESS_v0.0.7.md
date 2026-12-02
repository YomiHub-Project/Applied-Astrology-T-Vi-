# Tiến độ làm việc – Yomi-Applied Astrology v0.0.7

Ghi khoảng 5 phút/lần (theo A.I Brain/02). Tác nhân: Claude (phiên chính) + Google Antigravity (`/swarm`).

**Mặc định đã chốt (26/11/2026):**
- Tên hiển thị `Yomi-Applied Astrology` (vi: `Yomi-Tử Vi Ứng Dụng`); giữ package `com.appliedastrology.tuvi` + khóa lưu trữ để cài đè không mất dữ liệu; tệp output `Yomi-AppliedAstrology-0.0.7-*`.
- Repo mới: `YomiHub-Project/Applied-Astrology-T-Vi-`.
- Bỏ hết cài đặt công cụ mạng (thẻ "Mạng" – Cloudflare trace/IP/VPN) theo yêu cầu Kiệt; không kiểm thử VPN.
- Dịch thư viện: làm dần (Antigravity), ghi tiến độ ở `translations/PROGRESS.md`.

| Thời gian | Việc đã làm | Trạng thái |
|---|---|---|
| 26/11/2026 09:27 | Bắt đầu v0.0.7: đọc A.I Brain 00–12, 2 tệp Excel, test report 0.0.6; xin quyền điều khiển máy (10 app + clipboard); giao việc A–F cho Antigravity qua /swarm (môi trường, repo mới, logo Yomi, Trang chủ/Chính sách, nháp README, dịch dần) · _build: 32_github_pages_about OK (xong 23:04)_ | Đang làm |
| 26/11/2026 09:37 | Sửa mã ở cloud xong đợt 1 (script biến đổi có assert, 17 tệp): tên Yomi- (68 ngôn ngữ, i18n_v7), logo Yomi vector Java+C# + icon/ICO 16–256/appx/mipmap từ logo gốc, repo YomiHub-Project, gỡ thẻ Mạng & VPN, sửa lỗi Windows cửa sổ hẹp bị cắt (LayoutSize), Setup đổi tên hiển thị + dọn lối tắt cũ, selftest 56 bước (23 thay, thêm 55 safe_area, 56 branding). javac OK, calendar 18/18, i18n 68/68, engine 98,18% · _build: 32_github_pages_about OK (xong 23:04)_ | Đang làm |
| 26/11/2026 09:40 | Đồng bộ mã + script build_release_0.0.7.ps1 (+4 .bat) về máy; sắp xếp thư mục: script cũ → build_scripts/archive, WORK_PROGRESS/AG_REPORT cũ → reports/, tệp nháp _note9_* → _scratch/ (gitignore) · _build: 32_github_pages_about OK (xong 23:04)_ | Đang làm |
| 26/11/2026 09:49 | BUILD_ONLY 0.0.7 xong 09:41–09:47, 14/14 bước OK: đối chiếu JS↔Java 3000/3000, C#↔Java trùng byte, kính trùng byte; 11 tệp Yomi-AppliedAstrology-0.0.7-*. Thu gọn ICO 141→63 KB (PNG vector cho cỡ lớn). Rà trang Chính sách/Trang chủ của Antigravity: sửa tên exe portable (AppliedAstrology.exe), endpoint releases/latest, bỏ câu 'mọi chức năng không cần mạng'. Chuẩn bị BUILD_TEST · _build: 12_checksums OK (xong 09:47)_ | Đang làm |
| 26/11/2026 09:50 | BUILD_TEST lượt 1 đang chạy (bắt đầu 09:49); trong lúc chờ: soạn README v0.0.7 theo mẫu Standard (dựa bản nháp Antigravity, sửa lệnh build/selftest/giấy phép), chuẩn bị RELEASE_NOTES + TECHNICAL_UPDATE_NOTES · _build: 03_android_build RUN_ | Đang làm |
| 26/11/2026 09:53 | Gom tệp rời của Applied Astrology trong D:\yh vào aa_archive/<bản> (không đụng tệp dự án khác, khóa ký giữ nguyên) · _build: 05_windows_compile RUN_ | Đang làm |
| 26/11/2026 10:07 | Lượt 1: Note 9 56/56 PASS (nâng cấp 0.0.6→0.0.7 OK, safe_area OK, branding 68/68). Phát hiện lỗi có sẵn từ 0.0.6: ô chi tiết Âm lịch ở chế độ 2 cột trên điện thoại – số dương/âm dính nhau ('2618'), nhãn âm lịch bị cắt → sửa Java+C# (nhóm Dương|Âm tự xuống dòng) + thêm kiểm tra vào selftest 24. Bỏ chép app_icon.ico thừa vào gói Windows · _build: 20_android_emulator_and_devices RUN_ | Đang làm |
| 26/11/2026 10:27 | Lượt 1 BUILD_TEST XONG 09:49–10:25: Note 9/Android 17/Android 6 56/56; Windows Win7 compat/Setup.exe/MSI/appx 56/56; portable 55/56 (46_perf_scroll 68,2 ms – máy bận; Win7 compat 40,3 ms; 0.0.6 cùng máy 37,6 ms). Setup: lối tắt Yomi- có, lối tắt cũ dọn, ARP tên mới. Lưu báo cáo → test_reports/0.0.7_round1. Chuẩn bị lượt 2 (sửa ô Âm lịch, bỏ ICO thừa) · _build: 22_test_report OK (xong 10:25)_ | Đang làm |
| 26/11/2026 10:29 | BUILD_TEST lượt 2 bắt đầu 10:29 (đủ bản sửa: ô chi tiết Âm lịch tự xuống dòng + kiểm tra ở selftest 24, bỏ app_icon.ico thừa trong gói Windows, chờ 30 s trước đo Windows). Antigravity: đã nhận phản hồi rà soát; chờ tín hiệu AG_RESUME để dịch tiếp (hạn mức mô hình còn ~15%) · _build: 00_probe_tools RUN_ | Đang làm |
| 26/11/2026 11:11 | Lượt 2 XONG 10:29–11:09: Android Note 9/17/6.0 56/56 (Note 9 gfx 7,42%→1,33%); Windows 6 gói 55/56 – chỉ FAIL 46_perf_scroll 61–73 ms, bản 0.0.6 đối chứng cùng lúc cũng FAIL (60,0 ms) → máy chậm chung (nóng/ứng dụng nền), không phải hồi quy. Không nới ngưỡng. Ô Âm lịch đã sửa (ảnh xác nhận). Thêm -ReportTag + build_scripts/RETEST_WINDOWS_v0.0.7.bat để chạy lại riêng Windows khi máy rảnh · _build: 22_test_report OK (xong 11:09)_ | Đang làm |
| 26/11/2026 11:12 | SHA-256 11/11 OK. Chạy lại riêng kiểm thử Windows (RETEST_WINDOWS_v0.0.7.bat, 11:12) sau khi máy nghỉ ~4 phút · _build: 00_probe_tools RUN_ | Đang làm |
| 26/11/2026 11:32 | Chạy lại Windows XONG 11:12–11:29: Win7 56/56 (59,0 ms), các gói khác 55/56 (46_perf_scroll ~60–71 ms), 0.0.6 đối chứng 64,4 ms → không hồi quy. Tài liệu xong: README (mẫu Standard + bảng tải có dung lượng), CHANGELOG, RELEASE_NOTES_0.0.7, TECHNICAL_UPDATE_NOTES phần v0.0.7, Trang chủ điền 12 dung lượng, A.I Brain (00/03/04/05/07/08/09/10/11/12). Chạy PUBLISH_v0.0.7.bat · _build: 22_test_report OK (xong 11:29)_ | Đang làm |

## HOÀN THÀNH v0.0.7 (26/11/2026 ~11:45) – dừng ghi tiến độ 5 phút/lần
- Phát hành: https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-/releases/tag/v0.0.7 – 17/17 tệp xác minh SHA-256; commit `b7c566f`; Pages HTTP 200; 12/12 link tải 206; API repo cũ chuyển hướng → v0.0.7.
- Kiểm thử (lượt 2 = bản phát hành): Note 9 / Android 17 / Android 6.0 56/56; Windows portable/Win7/Setup/MSI/appx 55/56 – chỉ `46_perf_scroll` khi máy chậm (0.0.6 cùng lúc cũng không đạt). Chạy lại Windows: Win7 56/56.
- Còn tiếp: Antigravity dịch thư viện dần (tín hiệu `D:/yh/aa007/AG_RESUME.txt` đã tạo); dư địa hiệu năng cuộn Windows cho bản sau.
| 26/11/2026 12:08 | Kiệt yêu cầu cập nhật link Trang chủ ở About: sửa bước 32 dùng host chữ thường; PUBLISH 12:05–12:07 (push 66fda04..ca66777) → About Website + mô tả = https://yomihub-project.github.io/Applied-Astrology-T-Vi-/ (đã xem trên github.com) · _build: 32_github_pages_about OK (xong 12:07)_ | Xong |

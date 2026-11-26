# Yomi-Applied Astrology v0.0.7 – Yomi-Tử Vi Ứng Dụng (đổi tên Yomi-, logo mới, repo YomiHub-Project, gỡ công cụ mạng, sửa bố cục)

Ứng dụng đổi tên thành **Yomi-Applied Astrology** với **logo Yomi** mới, chuyển về repo **[YomiHub-Project/Applied-Astrology-T-Vi-](https://github.com/YomiHub-Project/Applied-Astrology-T-Vi-)**, gỡ bỏ thẻ **"Mạng & VPN"**, và sửa 2 lỗi bố cục làm nội dung bị cắt (cửa sổ Windows hẹp, ô chi tiết Âm lịch 2 cột).

🏠 Trang chủ: https://yomihub-project.github.io/Applied-Astrology-T-Vi-/ · 🔒 Chính sách quyền riêng tư: https://yomihub-project.github.io/Applied-Astrology-T-Vi-/privacy.html

### Mới
- **Tên Yomi-Applied Astrology / Yomi-Tử Vi Ứng Dụng** trên 68 ngôn ngữ, nhãn ứng dụng Android, tiêu đề cửa sổ, bộ cài, Apps & features.
- **Logo Yomi**: vẽ vector trong ứng dụng; biểu tượng Android, `.ico` Windows 8 cỡ (16–256 px), ảnh appx mới.
- **Repo mới** cho kiểm tra cập nhật, báo lỗi, Trang chủ. Tên tệp cài đặt có tiền tố `Yomi-`.
- Tự kiểm thử **56 bước** (thêm kiểm tra vùng an toàn và tên Yomi-/repo mới).

### Đã gỡ
- Thẻ **"Mạng & VPN"** trong Cài Đặt (kiểm tra Cloudflare trace / IP / VPN). Kết nối mạng duy nhất ứng dụng tự thực hiện: kiểm tra và tải bản cập nhật từ GitHub.

### Sửa lỗi
- **Windows**: cửa sổ hẹp (< 720 px) không còn bị cắt mất phần phải của thanh tiêu đề, thanh tab, hộp thoại; tự chuyển sang thanh tab phía dưới.
- **Âm lịch**: ô chi tiết ngày ở chế độ 2 cột trên điện thoại không còn dính số / cắt nhãn (lỗi có từ bản trước).
- **Setup.exe**: dọn lối tắt "Applied Astrology" cũ khi nâng cấp.
- Gói Windows không còn chép thừa tệp biểu tượng.

### Kết quả kiểm thử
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

Video kiểm thử được đính kèm trong Release này.

## Cài đặt
| Thiết bị | Tệp |
|---|---|
| Android 6.0+ ARM 64-bit (phần lớn điện thoại) | `Yomi-AppliedAstrology-0.0.7-arm64-v8a.apk` |
| Android 6.0+ ARM 32-bit | `Yomi-AppliedAstrology-0.0.7-armeabi-v7a.apk` |
| Android x86_64 / emulator / Chromebook | `Yomi-AppliedAstrology-0.0.7-x86_64.apk` |
| Windows 7 SP1 → 11: bộ cài .exe (khuyên dùng) | `Yomi-AppliedAstrology-0.0.7-windows-Setup.exe` |
| Windows 10/11: .appxbundle | chạy `Yomi-AppliedAstrology-0.0.7-windows-appx-install.bat` (để cùng thư mục với `.appxbundle` và `.cer`) |
| Windows 7 SP1 → 11: portable (không cần cài) | `Yomi-AppliedAstrology-0.0.7-windows-portable.zip` (giải nén, chạy `AppliedAstrology.exe`) |
| Windows: MSI | `Yomi-AppliedAstrology-0.0.7-windows-x64.msi` / `-x86.msi` / `-arm64.msi` |

Bản ARM64 dành cho Windows 10/11 trên ARM (Windows 7 không có bản ARM). Windows 7 SP1 cần .NET Framework 4.5+.

**Nâng cấp từ 0.0.6 (hoặc cũ hơn):** cài đè trực tiếp – hồ sơ, đánh dấu, cài đặt được giữ nguyên. Bản cũ cũng tự tìm thấy bản này trong *Cài Đặt › Giới thiệu › Cập nhật* (GitHub chuyển hướng repo cũ sang repo mới).

Kiểm tra toàn vẹn bằng `SHA256SUMS-0.0.7.txt`. Bộ cài ký bằng chứng chỉ tự tạo nên SmartScreen có thể cảnh báo: bấm *More info › Run anyway*.

## Chi tiết
`test_reports/0.0.7/TEST_REPORT.md`, `TECHNICAL_UPDATE_NOTES.md` (phần v0.0.7), `CHANGELOG.md`.

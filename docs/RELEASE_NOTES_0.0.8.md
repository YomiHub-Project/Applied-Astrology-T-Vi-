# Yomi-Applied Astrology v0.0.8 – Yomi-Tử Vi Ứng Dụng (bản dịch thư viện tải khi cần, cuộn Windows mượt hơn)

Thư viện 611 bài của Bửu Đình giờ **đọc được bằng ngôn ngữ đang chọn**: bản dịch từng chương được tải từ GitHub lúc mở, kiểm tra SHA-256 và lưu lại để đọc không cần mạng. Tiếng Anh có **396/611 bài** (bản 0.0.7: 109 bài); bản dịch mới được đẩy lên dần và ứng dụng tự nhận, **không cần cập nhật ứng dụng**.

🌐 Website: https://yomihub-project.github.io/Yomi-Website/applied-astrology/ · 🔒 [Chính sách quyền riêng tư](https://yomihub-project.github.io/Yomi-Website/applied-astrology/privacy.html)

### Mới
- **Bản dịch thư viện tải khi cần** (Android + Windows): chọn ngôn ngữ khác tiếng Việt → mở chương nào, ứng dụng tải bản dịch chương đó (vài trăm KB) từ `raw.githubusercontent.com`, kiểm SHA-256 theo chỉ mục, lưu cache. Bài chưa dịch hiện **bản gốc tiếng Việt**. Màn đọc có nút **Xem bản gốc / Xem bản dịch**; tên bài trong danh sách chương theo ngôn ngữ đang chọn.
- **Cài Đặt › Ngôn ngữ**: công tắc *Bản dịch thư viện (tải khi cần)* và nút *Xóa bản dịch đã tải* (hiện dung lượng cache).
- **Dịch thêm**: tiếng Anh thêm chương 02, 03, 04, 05, 06, 08 đầy đủ và một phần chương 01, 10, 11 (tổng 396/611 bài); các ngôn ngữ khác giữ phần đã dịch (67 ngôn ngữ, 1140 bài).
- **"Có gì mới"** hiển thị theo ngôn ngữ đang chọn (0.0.8 có đủ 68 ngôn ngữ; trước đây chỉ tiếng Việt/tiếng Anh).
- 8 chuỗi giao diện mới, đủ **68 ngôn ngữ**.
- Tự kiểm thử **57 bước** (thêm `57_lib_translation`: logic gói với máy chủ giả, tải thật từ GitHub, màn đọc, chuỗi 68 ngôn ngữ).

### Cải thiện
- **Windows: cuộn mượt hơn** – trong lúc cuộn chỉ vẽ dải mới lộ ra (59/60 khung), vẽ lại đầy đủ khi dừng. Cùng máy, cùng lượt: 0.0.8 34,6–35,9 ms/khung ↔ 0.0.7 36,5–37,2 ms.

### Kết nối mạng
Ngoài kiểm tra cập nhật, ứng dụng tải **bản dịch thư viện** từ GitHub khi bạn mở một chương ở ngôn ngữ khác tiếng Việt (chỉ gửi yêu cầu tải tệp, không gửi dữ liệu cá nhân). Tắt được trong Cài Đặt; khi chọn tiếng Việt ứng dụng không tải gì.

### Kết quả kiểm thử
| Nền tảng | Vòng 1 | Vòng 2 | Vòng 3 (bản phát hành) |
|---|---|---|---|
| Samsung Galaxy Note 9 (Android 10, USB) – nâng cấp từ 0.0.7 | 57/57 | 57/57 | 57/57 |
| Emulator Android 17 (API 37) – nâng cấp từ 0.0.7 | 57/57 | 57/57 | 57/57 |
| Emulator Android 6.0 (API 23) – nâng cấp từ 0.0.7 | 57/57 | 57/57 | 57/57 |
| Windows portable / chế độ Windows 7 | 57/57 / 57/57 | 57/57 / 57/57 | 57/57 / 57/57 |
| Windows Setup.exe (nâng cấp 0.0.7) / MSI x64 / appxbundle | 57/57 ×3 | 57/57 ×3 | 57/57 / 55/57 → chạy lại riêng Windows: 57/57 / 57/57 |

- **Cuộn Windows (bước 46, vòng 3):** 0.0.8 34,7–36,4 ms/khung ↔ 0.0.7 37,2 ms (cùng máy, cùng lượt); `fast=59/60`.
- **Android (bước 46):** 16,8–18,1 ms/khung. **gfxinfo vòng 3** (0.0.7 ↔ 0.0.8): Note 9 7,73% ↔ 1,79%; Android 17 2,39% ↔ 2,58%; Android 6 0% ↔ 7,74%. Emulator Android 6 dao động hai mức (~0% hoặc ~7,7%) ở cả hai phiên bản – bản 0.0.7 cũng từng đo 7,72–7,85% – nên đây là nhiễu emulator, không phải lỗi mới.
- **MSI x64 vòng 3:** 55/57 do mạng chập chờn (bước 30/31 kiểm tra cập nhật quá 12 giây); chạy lại riêng phần Windows trên đúng tệp phát hành: cả 5 gói 57/57.
- **Bước 57 – tải bản dịch thật từ GitHub:** 445–816 ms.

Video kiểm thử được đính kèm trong Release này.

## Cài đặt
| Thiết bị | Tệp |
|---|---|
| Android 6.0+ ARM 64-bit (phần lớn điện thoại) | `Yomi-AppliedAstrology-0.0.8-arm64-v8a.apk` |
| Android 6.0+ ARM 32-bit | `Yomi-AppliedAstrology-0.0.8-armeabi-v7a.apk` |
| Android x86_64 / emulator / Chromebook | `Yomi-AppliedAstrology-0.0.8-x86_64.apk` |
| Windows 7 SP1 → 11: bộ cài .exe (khuyên dùng) | `Yomi-AppliedAstrology-0.0.8-windows-Setup.exe` |
| Windows 10/11: .appxbundle | chạy `Yomi-AppliedAstrology-0.0.8-windows-appx-install.bat` (để cùng thư mục với `.appxbundle` và `.cer`) |
| Windows 7 SP1 → 11: portable (không cần cài) | `Yomi-AppliedAstrology-0.0.8-windows-portable.zip` (giải nén, chạy `AppliedAstrology.exe`) |
| Windows: MSI | `Yomi-AppliedAstrology-0.0.8-windows-x64.msi` / `-x86.msi` / `-arm64.msi` |

Bản ARM64 dành cho Windows 10/11 trên ARM (Windows 7 không có bản ARM). Windows 7 SP1 cần .NET Framework 4.5+.

**Nâng cấp từ 0.0.7 (hoặc cũ hơn):** cài đè trực tiếp – hồ sơ, đánh dấu, cài đặt được giữ nguyên; bản cũ tự tìm thấy bản này trong *Cài Đặt › Giới thiệu › Cập nhật*.

Kiểm tra toàn vẹn bằng `SHA256SUMS-0.0.8.txt`. Bộ cài ký bằng chứng chỉ tự tạo nên SmartScreen có thể cảnh báo: bấm *More info › Run anyway*.

## Chi tiết
`test_reports/0.0.8/TEST_REPORT.md`, `TECHNICAL_UPDATE_NOTES.md` (phần v0.0.8), `CHANGELOG.md`.

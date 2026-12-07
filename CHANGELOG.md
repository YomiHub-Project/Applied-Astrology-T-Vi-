# Changelog

## 0.0.8 – 07/12/2026 · Yomi-Applied Astrology
### Bản dịch thư viện tải khi cần
- **Gói dịch trên GitHub** (`translations/packs/`, nhánh `main`): `index.json` (số bài đã dịch, SHA-256, dung lượng từng chương) + `<mã>/NN.json` (mảng đúng số bài của chương, `null` = chưa dịch). Sinh bằng `tools/build_lib_packs.js` từ `translations/lib/` (hỗ trợ tệp cả chương, `part1/part2/part1a/part1b/part1b_k/subk` và mới `NN_rS` cho chương dịch dở).
- **Android `core/LibTr.java`, Windows `Core2.cs › LibTr`** (cùng thuật toán): tải index (tối đa 1 lần/24 giờ, luồng nền), tải chương khi mở, kiểm SHA-256 (sai thì làm mới index 1 lần rồi kiểm lại), ghi tạm + đổi tên, cache trong bộ nhớ; `Library` có lớp phủ bản dịch (`trGet/TrArt`, `displayTitle`).
- Màn đọc: hiện bản dịch, nút *Xem bản gốc/Xem bản dịch*, dòng ghi chú "Bản dịch – nguyên tác tiếng Việt của Bửu Đình"; bài chưa dịch hiện bản gốc kèm thông báo. Danh sách chương: tên bài dịch, tải trước chương khi mở.
- Cài Đặt: công tắc *Bản dịch thư viện (tải khi cần)*, nút *Xóa bản dịch đã tải* (hiện dung lượng).
- Dịch thêm (Antigravity + Claude): tiếng Anh 109 → **396/611 bài** (thêm đủ chương 02, 03, 04, 05, 06, 08; một phần 01, 10, 11). Tổng 67 ngôn ngữ, 1140 bài.
### Cải thiện
- **Windows cuộn mượt hơn**: từ bước thứ hai của một lần cuộn chỉ gọi `Scroll.Update()` vẽ dải mới lộ ra (WinForms đã chép khối bằng `ScrollWindowEx`), vẽ lại đầy đủ khi dừng (`WinMain.ScrollFast`). Selftest 46 ghi `fast=59` (59/60 khung).
- **"Có gì mới" theo ngôn ngữ đang chọn** (`tools/changelog_v8.json` đủ 68 ngôn ngữ; thiếu thì dùng tiếng Anh).
- 8 khóa giao diện mới × 68 ngôn ngữ (`tools/i18n_v8/`, sinh bằng `tools/make_i18n_v8.js`; build: `0 filled from en/vi`).
### Kiểm thử
- Tự kiểm thử **57 bước**: thêm `57_lib_translation` (máy chủ giả: tải/SHA/cache/từ chối gói sai/xóa; tải thật en/07 từ GitHub – kiểm TLS Android 6; màn đọc có nút chuyển; 8 chuỗi × 68 ngôn ngữ). Selftest trả lại ngôn ngữ ban đầu khi kết thúc.
- 3 vòng trên Note 9, Android 17, Android 6.0, Windows portable/Win7/Setup.exe/MSI x64/appxbundle: tất cả 57/57.
### Script
- `build_release_0.0.8.ps1` + `BUILD/BUILD_ONLY/BUILD_TEST/PUBLISH_v0.0.8.bat`: versionCode 8001–8003, thư mục tạm `D:\yh\aa008`, bước 01 dựng lại gói dịch và cảnh báo nếu GitHub chưa có gói en/07.

## Website – 27/11/2026 (không đổi ứng dụng, vẫn v0.0.7)
- **Website chuyển sang repo [YomiHub-Project/Yomi-Website](https://github.com/YomiHub-Project/Yomi-Website)**, thư mục `applied-astrology/`: https://yomihub-project.github.io/Yomi-Website/applied-astrology/
- **Trang Tải Xuống mới** (`download.html`): toàn bộ 12 link tải v0.0.7 + bản cũ chuyển từ Trang Chủ sang; thêm bảng "Chọn bản nào?" và cách kiểm tra SHA-256.
- **Trang Hướng Dẫn Sử Dụng mới** (`guide.html`): cài đặt (Android, Setup.exe, Portable, MSI, AppX, Windows 7), 6 tab, lập lá số, Âm lịch, Thư viện, Luận giải, Hồ sơ, Cài đặt, cập nhật & báo lỗi, sao lưu & gỡ cài đặt, câu hỏi thường gặp – song ngữ Việt/Anh.
- Trang Chủ: bỏ mục Tải về, nút dẫn sang Tải Xuống và Hướng Dẫn; sửa mô tả Trợ lý luận giải và Cập nhật cho khớp ứng dụng. Thanh điều hướng chung 4 trang, giao diện điện thoại có menu.
- `docs/index.html`, `docs/privacy.html` thành trang chuyển hướng (link cũ và `#download` vẫn dùng được). README, script phát hành (bước 32) và A.I Brain trỏ về địa chỉ mới.

## 0.0.7 – 26/11/2026 · Yomi-Applied Astrology
### Đổi tên, logo, repo mới (Creat & Update)
- Tên ứng dụng thêm tiền tố **Yomi-**: `Yomi-Applied Astrology` / `Yomi-Tử Vi Ứng Dụng` – 68 ngôn ngữ (`tools/i18n_v7`), nhãn launcher Android, tiêu đề cửa sổ, AppxManifest, Setup.exe, MSI, thông tin gỡ lỗi.
- **Logo Yomi** (YomiHub-Project/Yomi-Logo): vẽ vector trong app (Android `MainActivity.Logo`, Windows `Icons.Logo`, không cấp phát khi vẽ); mipmap Android, `app_icon.ico` 8 cỡ 16–256 px (bản cũ: 1 cỡ 16 màu), ảnh appx, `assets/logo_*.png`, `logo.svg` sinh bằng `tools/make_icons_v7.py`.
- **Repo chuyển sang `YomiHub-Project/Applied-Astrology-T-Vi-`**: kiểm tra cập nhật, báo lỗi, giấy phép, Trang chủ (`yomihub-project.github.io`), mục About. Tệp phát hành `Yomi-AppliedAstrology-0.0.7-*`; giữ package, thư mục cài, `AppliedAstrology.exe`, khóa lưu trữ → cài đè không mất dữ liệu; bản 0.0.6 vẫn tìm thấy bản mới (GitHub chuyển hướng repo cũ).
- **Gỡ thẻ "Mạng & VPN"** (Cloudflare trace / IP / VPN) – không còn công cụ mạng; selftest 23 thành `23_no_network_tools`; trang Chính sách bỏ mục Cloudflare.
- **README** viết lại theo mẫu *The-Documentation-Compendium – Standard*, có bảng tải v0.0.7.
- **Sắp xếp thư mục**: script/bat cũ → `build_scripts/archive/`; `WORK_PROGRESS_*`, `AG_REPORT_*` → `reports/`; tệp nháp → `_scratch/` (gitignore). Trên máy: tệp rời của dự án trong `D:\yh` → `aa_archive/<bản>/`.
### Sửa lỗi
- **Windows: cửa sổ hẹp (< 720 px) bị cắt** phần phải của thanh tiêu đề, thanh tab, hộp thoại – bố cục theo kích thước thật (`LayoutSize`), cửa sổ hẹp chuyển sang thanh tab dưới.
- **Âm lịch: ô chi tiết ngày ở chế độ 2 cột trên điện thoại** (màn hình lớn/DeX) – số dương và âm dính nhau ("2618"), nhãn âm lịch bị cắt (lỗi có từ 0.0.6) → nhóm Dương | Âm tự xuống dòng (Android `Ui.Flow`, Windows `Box.Dir.Wrap`).
- **Setup.exe** dọn lối tắt "Applied Astrology" cũ khi nâng cấp, tạo lối tắt "Yomi-Applied Astrology"; gỡ cài xóa cả hai.
- Câu hướng dẫn cấp quyền cài đặt / mã QR nhắc đúng tên mới (68 ngôn ngữ).
- Gói Windows không còn chép thừa `app_icon.ico` (biểu tượng đã nhúng trong exe).
### Kiểm thử
- Tự kiểm thử **56 bước** (thêm `55_safe_area` – thanh trạng thái/điều hướng không che nội dung, cả cửa sổ Windows hẹp; `56_branding` – tên Yomi- 68/68 + repo mới; bước 24 kiểm ô chi tiết Âm lịch không bị cắt).
- Lượt 1 (09:49–10:25): Note 9, Android 17, Android 6.0 – 56/56; Windows chế độ Win7, Setup.exe, MSI x64, appxbundle – 56/56; portable 55/56 (`46_perf_scroll` 68,2 ms, lần chạy đầu khi máy bận).
- Lượt 2 – bản phát hành (10:29–11:09): Note 9, Android 17, Android 6.0 – **56/56**; Windows 6 gói 55/56 – chỉ `46_perf_scroll` 61–73 ms, bản 0.0.6 đối chứng cùng lúc 60,0 ms (cũng không đạt).
- Chạy lại Windows (11:12–11:29): Win7 56/56 (59,0 ms); portable/Setup/MSI/appx 55/56; 0.0.6 đối chứng 64,4 ms. Kết luận: không hồi quy, ngưỡng giữ nguyên.
- Galaxy Note 9 khung giật (gfxinfo, cùng lượt): lượt 1 6,69% ↔ 7,17%; lượt 2 7,42% ↔ 1,33%. Số liệu emulator dao động mạnh giữa các lần đo.

## 0.0.6 – 18/11/2026
### Sửa lỗi lag Windows (Creat & Update mục 4) – đo trên cùng máy, bản 0.0.5 ↔ 0.0.6
- **Cuộn**: 94,6 ms/khung → **39,2 ms/khung** (bản portable, 120 thẻ kết quả, 60 khung).
  - Khung cuộn vẽ nền tinh vân không co giãn (0.0.5 vẽ `DrawImage` có nội suy + vẽ nền form 2 lần mỗi khung).
  - Chỉ vẽ lại điều khiển đang nằm trong khung nhìn (0.0.5 vẽ lại cả cây, kể cả hàng trăm điều khiển ngoài màn hình).
  - Đang cuộn: thẻ kính dùng lại nền đã dựng; dừng cuộn 220 ms mới vẽ lại chính xác (~100 ms, 1 lần).
  - Khung không kính và chữ trong suốt vẽ thẳng ảnh nền thay cho cơ chế nền trong suốt nhiều tầng của WinForms.
  - Form và bố cục dùng chung một kích thước ảnh nền (không co giãn lại liên tục).
- **Tìm kiếm**: 2342 ms → 506 ms – thư viện 611 bài được nạp và bỏ dấu sẵn ở luồng nền khi mở app.
- **Mở tab**: tab chậm nhất 1955 ms → 745 ms – kết quả tìm kiếm phân trang.
- Android: Galaxy Note 9 khung giật 12,67% → 5,69%; Android 6.0 14,87% → 0%.
- Kiểm thử: 54/54 trên Note 9, Android 17, Android 6.0, Windows portable/Win7/Setup.exe/MSI/appxbundle.
### Mới
- **Kết quả tìm kiếm phân trang** 40 mục/lần + nút **"Xem thêm (n)"** (Android & Windows), tối đa 300 kết quả; chuỗi mới `show_more` × 68 ngôn ngữ.
- **Trang chủ** (`docs/index.html`) và **Chính sách quyền riêng tư** (`docs/privacy.html`) song ngữ trên GitHub Pages, gắn vào mục About của repo.
- Tự kiểm thử **54 bước** (thêm `53_results_paging`, `54_library_warm`); báo cáo có bảng hiệu năng Windows 0.0.5 ↔ 0.0.6 (chạy selftest bản 0.0.5 trên cùng máy).
- Bắt đầu dịch thư viện 611 bài sang 67 ngôn ngữ (`translations/`, bảng thuật ngữ thống nhất) – sẽ tích hợp vào app theo kiểu tải khi cần ở bản sau.
### Sửa lỗi khác
- **Android 6**: Liquid Glass không dựng xong / hộp thoại kích thước 0 khi màn hình tắt giữa chừng – app giữ màn hình sáng khi tự kiểm thử; script giữ emulator luôn sáng (`stayon true`).
- Emulator kiểm thử dùng GPU thật (`-EmuGpu auto`); trước đây GPU phần mềm làm mọi bản đều "giật" 98–100% trên emulator.
- Script phát hành không còn lưu email; danh tính git lấy từ cấu hình máy.

## 0.0.5 – 17/11/2026
### Sửa lỗi lag, giật, treo (Creat & Update mục 3)
- **Liquid Glass viết lại** (Android `GlassViews`, lõi `Glass` Java/C#, Windows `WinUi`):
  - Khúc xạ chỉ tính ở **dải viền vát** (bản đồ khúc xạ thưa, ~5–10% số điểm ảnh); phần lõi tấm kính do **GPU** vẽ (BitmapShader + ColorMatrix).
  - Mọi phép tính ảnh (tinh vân, làm mờ, khúc xạ) chạy ở **luồng nền**; mở hộp thoại, thông báo, đổi cài đặt không còn đứng hình.
  - Cuộn: chỉ vẽ lại thẻ đang hiển thị **và đổi vị trí**, tối đa 1 lần mỗi khung hình; bỏ bóng đổ từng thẻ; không tạo đối tượng vẽ mới mỗi khung.
  - Bộ nhớ bản đồ khúc xạ giảm ~10 lần (hộp thoại 1342×2385: ~51 MB → ~3,5 MB/mục, cache 24 → 12 mục).
  - Windows: nền và ảnh mờ dựng sẵn đúng kích thước (PArgb), vẽ không co giãn; bộ đệm nền cho từng khung kính (LRU 48); gộp yêu cầu vẽ khi cuộn; mở hộp thoại chụp nền bằng BitBlt thay cho DrawToBitmap; đổi cỡ cửa sổ không dựng lại tinh vân.
- Kết quả đo (gfxinfo, cùng máy, cùng thao tác): Galaxy Note 9 – khung giật 9,81% → 6,57%, p99 25 → 19 ms; mở hộp thoại ~1 ms trên luồng UI.
### Mới
- **Công tắc Bật/Tắt Liquid Glass** trong *Cài Đặt › Liquid Glass* (Creat & Update mục 2). Tắt = giao diện phẳng nhẹ nhất. Máy cấu hình thấp (RAM ít, Android 6–7) lần đầu tự dùng Kính mờ. 4 chuỗi mới × 68 ngôn ngữ.
- Tự kiểm thử **52 bước** (thêm: công tắc Liquid Glass, đo cuộn, mở hộp thoại, đổi tab, đổi cài đặt, độ ổn định kính, bộ nhớ, toàn dải Âm Lịch 1900–2099).
- Build: đối chiếu engine kính Java↔C# (trùng từng byte); đo gfxinfo bản cũ ↔ bản mới trên mỗi thiết bị Android; video kiểm thử Android ghi đủ (nhiều phần).
### Sửa lỗi khác
- **Âm lịch "mùng 0"**: một số ngày (7/5/2054, 9/4/2062) bị đổi thành mùng 0 do ước lượng chỉ số tuần trăng lệch. Đã sửa ở Java, C# và engine JS chuẩn; kiểm tra 73.018 ngày 1900–2099: 0 lỗi, đổi xuôi/ngược khớp hoàn toàn.
- Nền tinh vân hết vệt vòng cung (mép các đám tinh vân mờ dần liên tục).
- Kính lỏng sắc nét hơn: lấy mẫu song tuyến tính thay cho điểm gần nhất.
- Selftest khởi động được cả khi hệ thống tự mở lại app sau khi cài đè (Android 17).
### Dung lượng
- APK, bản portable và Setup.exe nén lại bằng **zopfli** (deflate chuẩn, tương thích Android 6 / Windows 7).

## 0.0.4 – 16/11/2026
### Mới
- **Viết lại thành ứng dụng native hoàn toàn**. Bản trước chạy giao diện HTML trong WebView/WebView2/IE11. Nay:
  - Android dùng Java Views kết hợp NDK.
  - Windows dùng C# WinForms + GDI+, chạy trên .NET Framework 4.5+.
  - Không còn trình duyệt nhúng nào, nên Windows Task Manager, SmartScreen và Android không còn nhận app là trình duyệt web.
- **Liquid Glass** gồm 3 chế độ: tắt, kính mờ, kính lỏng. Thanh tiêu đề, thanh tab và hộp thoại khúc xạ thật (Snell, mép kính phản sáng); thẻ dùng kính mờ.
  - **Cài Đặt › Liquid Glass** có 11 tùy chọn: chế độ, nền (tinh vân / cực quang / trơn), độ mờ, độ khúc xạ, độ dày viền, độ phủ màu, phản sáng, bão hòa, kính cho thẻ, kính cho lá số và khôi phục mặc định.
- Biểu tượng tab vẽ bằng vector, hiển thị giống nhau trên mọi máy.
- Logo mới (sao 8 cánh) vẽ native.
- Tự kiểm thử **44 bước**, trước là 36. Các bước mới: Liquid Glass, kiểm tra không có WebView, và cả 68 ngôn ngữ.
- Build có bước đối chiếu lõi native với engine JS gốc: 3000 lá số, 4000 ngày âm lịch và 1608 lần đổi Âm→Dương đều khớp. Tệp kết quả của C# trùng từng byte với Java.
### Sửa lỗi / cải thiện
- Android 15+: nội dung và nút không bị thanh trạng thái, thanh điều hướng, tai thỏ hay bàn phím che (giữ nguyên ở bản native).
- Thanh tab: nhãn dài (ví dụ tiếng Pháp) tự thu nhỏ cỡ chữ hoặc rút gọn bằng "…" thay vì đè lên tab bên cạnh.
- Windows 7: bỏ API của .NET 4.6 (ToUnixTimeMilliseconds) để chạy được trên .NET 4.5.
- Khi nâng cấp từ 0.0.3, Setup.exe tự xóa các tệp cũ không còn dùng: `web/`, `runtimes/` và các DLL WebView2.
- Dung lượng giảm: APK 2,94 → 2,87 MB, Setup.exe 3,19 → 2,87 MB, portable 3,17 → 2,85 MB, appxbundle 10,0 → 9,45 MB, MSI 2,31 → 2,13 MB. App mở nhanh hơn vì không phải khởi động trình duyệt.
- Dữ liệu người dùng giữ nguyên khi cập nhật (cùng khóa lưu với 0.0.3).

## 0.0.3 – 03/11/2026
### Mới
- Mục **Âm Lịch** riêng: lịch tháng Âm Dương GMT+7, Can Chi ngày/tháng/năm, nạp âm, 24 tiết khí, ngày Hoàng đạo/Hắc đạo, 12 Trực, giờ hoàng đạo, ngày lễ âm/dương, đổi Dương ↔ Âm, lập lá số từ một ngày.
- **Lục Thập Hoa Giáp & Nạp Âm** kèm năm sinh, và **6 màu giấy lót nền** lá số – bổ sung từ khung lập lá số (Frame 3) của SWF gốc.
- Trang **Giới thiệu ứng dụng** (kiểu Aniyomi/Mangayomi): kiểm tra cập nhật từ GitHub Releases, **tự tải và cài** (Android: trình cài hệ thống; Windows: Setup.exe/MSI/portable/appx), có gì mới, **nhật ký ứng dụng**, **báo cáo lỗi** (JS + sự cố native, gửi GitHub Issues), thông tin gỡ lỗi, giấy phép.
- **68/68 ngôn ngữ dịch đầy đủ** (thêm 17 ngôn ngữ trước đây dùng tiếng Anh).
- Thanh trạng thái/điều hướng Android đổi màu theo giao diện; trình cài appx tự xin quyền Admin.
- Tự kiểm thử 36 bước (từ 24), kiểm thử nâng cấp 0.0.2 → 0.0.3, unit test lịch.
### Sửa lỗi
- Android 15+: nội dung, nút và thanh tab bị thanh trạng thái/thanh điều hướng che (edge-to-edge).
- Android 6.0: không tải được tệp từ GitHub (thiếu root CA DigiCert Global Root G2) – thêm root CA dự phòng.
- appxbundle: làm rõ lỗi 0x80073CF0 (thực chất 0x800B0109 – chứng chỉ chưa được tin cậy ở Local Machine) và thêm trình cài.
- Biểu tượng thanh tab (☾ ☯) hiển thị thành emoji trên Samsung – thay bằng biểu tượng SVG.
- Windows (chế độ IE11 cho Windows 7/8.1): cửa sổ trắng trên máy có driver đồ họa không tương thích – chuyển MSHTML sang dựng hình phần mềm.

## 0.0.2 – 02/11/2026
### Mới
- Thư viện Bửu Đình: 611 bài nguyên văn / 13 chương khôi phục từ SWF, có chương An Sao (giải mã chữ tĩnh). Tìm kiếm toàn văn có dấu hoặc không dấu, đánh dấu bài, đọc tiếp, chỉnh cỡ chữ.
- Bài viết liên quan cho từng cung (theo chính tinh, vị trí, cung chức, cặp sao, bộ sao).
- Trợ lý luận giải ngoại tuyến: tổng quan, công danh, tài lộc, phu thê, sức khỏe, hạn năm, kèm trích dẫn.
- Lưu niên (lưu Thái Tuế, Lộc Tồn, Kình, Đà, Mã, Tứ Hóa), đại hạn và tiểu hạn đang đi, Mệnh chủ/Thân chủ, quan hệ Mệnh–Cục, Âm Dương thuận/nghịch lý.
- Hồ sơ nhiều lá số; xuất PNG, mã QR, chia sẻ, in; sao lưu/khôi phục JSON.
- 68 ngôn ngữ (51 đã dịch đầy đủ), hỗ trợ RTL.
- Android: thư viện native `libaacore.so` cho từng ABI (tìm kiếm C/NDK); hỗ trợ DeX/đa cửa sổ; đọc trạng thái mạng.
- Windows: WebView2 + IE11 (Windows 7), x86/x64/ARM64; Setup.exe (cài không cần quyền Admin, có trình gỡ), MSI, appxbundle, portable.
- Tự kiểm thử 24 bước; script build/kiểm thử/phát hành `build_release_0.0.2.ps1`.
### Sửa lỗi
- Âm lịch sai, 12 cung an ngược chiều, Tuần sai, Khôi/Việt, độ sáng chính tinh, trợ lý giả lập, VPN luôn báo an toàn, APK chứa thư viện của app khác, APK trùng hash, JS ES6 lỗi trên IE11, tên Visicons.

## 0.0.1 – 01/11/2026
- Bản đầu tiên chuyển từ Flash SWF.

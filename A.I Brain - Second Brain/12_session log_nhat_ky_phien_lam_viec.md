# 12 – Nhật ký phiên làm việc

Mỗi phiên (người hoặc AI) thêm **một mục ở đầu danh sách** (mới nhất trên cùng) trước khi kết thúc, theo mẫu:

```
## <dd/mm/yyyy hh:mm–hh:mm> · <tác nhân> · <phiên bản> · <mục tiêu>
- Đã làm: …
- Kết quả: … (số liệu, link)
- Còn dở / bàn giao: …
- Bài học đã ghi vào: <tệp A.I Brain>
```
Chi tiết theo phút nằm trong `WORK_PROGRESS_v<ver>.md`; chi tiết kỹ thuật nằm trong `TECHNICAL_UPDATE_NOTES.md`. Nhật ký này chỉ là bản tóm tắt để nhìn nhanh lịch sử.

---

## 07/12/2026 ~08:30–13:30 · Claude (+ Google Antigravity qua /swarm) · v0.0.8 · Bản dịch thư viện tải khi cần, phát hành 0.0.8
- Đã làm: 9 mục Feature Check + backlog 0.0.7; gói dịch `translations/packs` trên main (67 ngôn ngữ, 87 gói, 1140 bài; tiếng Anh 396/611); `LibTr` Java/C#, nút bản gốc/bản dịch, cài đặt bật/tắt + xóa; "Có gì mới" 68 ngôn ngữ; cuộn Windows vẽ dải mới; selftest 57 bước.
- Kết quả: 3 vòng BUILD_TEST đều 57/57 (MSI vòng 3 55/57 do mạng → chạy lại 57/57); kết quả kiểm thử ở `tests/test app/0.0.8/`.
- Còn dở / bàn giao: dịch tiếp tiếng Anh ch09 (109 bài), ch10 30–99, ch01 24–40, ch11 14–32; ch12/13 cho 10 ngôn ngữ → đẩy gói dần (commit dữ liệu, không cần phát hành).
- Bài học đã ghi vào: 03, 04, 05, 09.

## 02/12/2026 08:45–~10:00 · Claude · 0.0.7 · Đẩy tệp kiểm thử + bản cũ lên GitHub, lọc nhạy cảm, dọn máy
- Đã làm: quét repo + lịch sử (không có token/khóa; thay email cá nhân, tên người dùng Windows, serial Note 9 ở 57 tệp); đưa lên `test_reports/` video kiểm thử 0.0.2–0.0.7, crosscheck, log portable, `0.0.7_round1`, `0.0.7_windows_retest`, `build_logs/`; `legacy/0.0.1`; sửa `.gitignore`. Đối chiếu từng tệp với cây GitHub (0 thiếu, 0 lệch kích thước) rồi mới xóa: `D:\yh\aa002–aa006`, `aa_archive` cũ, thư mục 0.0.1, build log cũ; repo trên máy chuyển sang sparse-checkout.
- Kết quả: commit `a3f650c` (894 tệp), `e3376a8` (698 tệp). Khóa ký giữ nguyên; khóa 0.0.1 chuyển vào `aa002_keys\old_v0.0.1`.
- Sơ suất: `build_logs\v004_tmp` bị xóa khi chưa có trên GitHub (gói đồng bộ 0.0.4 – có trong lịch sử git; 2 ghi chú `tun_004*.md` + `qr.tgz` mất).
- Còn dở / bàn giao: email cá nhân vẫn ở thông tin tác giả 28 commit cũ (cần viết lại lịch sử nếu muốn xóa).
- Bài học đã ghi vào: 04, 10.

## 27/11/2026 07:59–~08:40 · Claude · Website · Chuyển website sang Yomi-Website, thêm Tải Xuống + Hướng Dẫn
- Đã làm:
  - Đọc A.I Brain; tóm tắt yêu cầu, Kiệt xác nhận: đặt site vào `Yomi-Website/applied-astrology/` (gốc repo là site YomiHub), thêm liên kết từ Trang Chủ YomiHub.
  - 4 trang song ngữ (Trang Chủ, **Tải Xuống** mới, **Hướng Dẫn Sử Dụng** mới, Chính Sách) + `assets/aa.css|aa.js`; Hướng Dẫn viết từ chuỗi giao diện/mã nguồn thật.
  - Repo app: `docs/index.html|privacy.html` → trang chuyển hướng; README, CHANGELOG, TECHNICAL_UPDATE_NOTES, bước 32 script, A.I Brain.
- Kết quả: Yomi-Website `64da0da..c29dd00`; Pages 200 cho 4 trang + CSS/JS; 12/12 link tải 206. Repo app `ca66777..76f91d7` (+ commit sửa mô tả About); About Website = site mới; link cũ `…/Applied-Astrology-T-Vi-/#download` → `download.html`, `privacy.html` → trang mới (đã thử trên trình duyệt). Link: https://yomihub-project.github.io/Yomi-Website/applied-astrology/
- 08:33 Kiệt yêu cầu thêm bản WordPress, dùng Cốc Cốc: 8 trang (vi/en) trên yomihubproject.wordpress.com, mẫu Blank, giao diện như GitHub (https://yomihubproject.wordpress.com/tu-vi-ung-dung/); 8/8 HTTP 200, liên kết nội bộ + neo mục lục đều đúng, 12 link tải/trang. Yomi-Website `2726186` (công cụ `wp_inline_aa.py` + `wp-export/applied-astrology/`).
- Còn dở / bàn giao: mỗi bản sau phải sửa `Yomi-Website/applied-astrology/download.html` và cập nhật nội dung 8 trang WordPress (`03` §8) (xem `03` §4–5, §8) và push repo đó riêng.
- Bài học đã ghi vào: 03 §8, 04 §8.

## 26/11/2026 09:11–~11:50 · Claude (+ Google Antigravity qua /swarm) · v0.0.7 · Yomi-, logo Yomi, repo YomiHub-Project, gỡ công cụ mạng
- Đã làm:
  - Đọc A.I Brain + 2 tệp Excel; tóm tắt yêu cầu, Kiệt xác nhận + bổ sung (repo mới, chia việc Antigravity, bỏ công cụ mạng, dịch làm dần).
  - Mã (script biến đổi có assert): tên Yomi- 68 ngôn ngữ, logo Yomi vector Java/C# + bộ biểu tượng (`tools/make_icons_v7.py`), repo YomiHub-Project, gỡ thẻ Mạng & VPN, sửa Windows cửa sổ hẹp bị cắt (`LayoutSize`), sửa ô chi tiết Âm lịch 2 cột (Flow/Wrap), Setup.exe tên hiển thị + dọn lối tắt cũ, selftest 56 bước.
  - Script `build_release_0.0.7.ps1` (`$Pre/$PrevPre`, remote mới, `-ReportTag`), sắp xếp thư mục repo + `D:\yh\aa_archive`.
  - BUILD_ONLY 1 lần, BUILD_TEST 2 lượt, chạy lại riêng Windows 1 lần; README theo mẫu Standard, CHANGELOG, RELEASE_NOTES, TECHNICAL_UPDATE_NOTES.
- Antigravity: kiểm tra môi trường + repo mới (xác nhận repo được chuyển, có quyền push), tải logo, Trang chủ/Chính sách (Claude sửa 3 lỗi), nháp README; dịch thư viện chờ tín hiệu `D:/yh/aa007/AG_RESUME.txt` (hạn mức thấp).
- Kết quả: Android 3 cấu hình 56/56; Windows 55/56 (chỉ `46_perf_scroll` khi máy chậm, 0.0.6 cùng lúc cũng không đạt). SHA-256 11/11.
- Phát hành: xem `TECHNICAL_UPDATE_NOTES.md` §7 phần v0.0.7.
- Bài học đã ghi vào: 03 §7, 04 §8, 05, 07 §B2, 08 §8, 09 §7, 10, 11 §5.

## 18/11/2026 21:21–21:50 · Claude · A.I Brain · Sắp xếp lại bộ nhớ dự án
- Đã làm: viết lại A.I Brain theo danh mục Kiệt đặt:
  - 00 bắt buộc đọc, 01 kiến trúc, 02 quy trình, 03 phát hành, 04 bài học kỹ thuật, 05 kiểm tra, 06 công cụ.
  - 07 quy tắc, 08 mẹo phiên AI, 09 điều phối tác nhân, 10 cấu trúc thư mục, **11 bàn giao, 12 nhật ký**.
  - Gộp `03_lessons_learned.md` cũ vào 04 rồi xóa (Kiệt cấp quyền xóa).
- Kết quả: 13 tệp. Đường dẫn công cụ lấy từ log `00_probe_tools`; cấu trúc thư mục lấy từ `ls` thật.
- Đã đẩy lên GitHub lúc 22:09 (PUBLISH_v0.0.6.bat): commit `53425b0..bfc92cb`, 33 tệp; Release giữ nguyên (18/18 trùng SHA-256, bỏ qua); Pages HTTP 200. Cùng commit có bản dịch chương 07 của 12 ngôn ngữ (en, zh-CN, zh-TW, ja, ko, fr, de, es, ru, pt-BR, th, id).
- Ghi chú: trong `D:\yh\aa006_refs` có `translate_en_07.js` của Antigravity, nên có thể nó đang dịch bằng script. Chưa kiểm tra.

## 18/11/2026 19:33–19:40 · Claude · v0.0.6 · Mục Tải về trên Trang chủ
- Đã làm:
  - Thêm `#download` vào `docs/index.html`: 12 thẻ có biểu tượng tải, link `releases/download/v0.0.6/…`, dung lượng, liên kết bản cũ.
  - Nút "Tải bản mới nhất" ở đầu trang trỏ tới mục này.
  - Sửa bảng thông số (Setup.exe native; appx x86/x64/arm64).
- Kết quả: 12/12 link trả mã 206; Pages HTTP 200 (37.968 byte); đã mở trang thật kiểm tra hiển thị.
- Bài học: `03` §5, `03` §4 (mỗi bản phải cập nhật mục Tải về).

## 18/11/2026 16:44–19:00 · Claude (+ Google Antigravity qua /swarm) · v0.0.6 · Sửa lag Windows, phân trang, Trang chủ
- Đã làm:
  - Đọc A.I Brain + Excel; tóm tắt và Kiệt xác nhận.
  - Sửa 5 nguyên nhân lag Windows; phân trang kết quả + `show_more` × 68 ngôn ngữ; nạp sẵn thư viện.
  - Android 6: giữ màn hình sáng khi selftest; emulator `-EmuGpu auto`; selftest 54 bước.
  - Script 0.0.6 có bước 32 (GitHub Pages + About), không còn lưu email.
  - 2 lượt BUILD_TEST, PUBLISH 2 lần.
- Antigravity:
  - Kiểm tra Release 0.0.5 (đủ, khớp SHA-256), adb/AVD, đếm ngôn ngữ (68/68).
  - Viết Trang chủ + Chính sách (Claude sửa câu sai và bổ sung các kết nối mạng).
  - Bắt đầu dịch thư viện vào `translations/`.
- Kết quả:
  - **54/54** trên 9 cấu hình. Windows: cuộn 94,6 → 39,2 ms/khung, tìm kiếm 2342 → 506 ms, tab chậm nhất 1955 → 745 ms. Note 9 khung giật 12,67% → 5,69%; Android 6 14,87% → 0%.
  - Release v0.0.6: 18/18 tệp khớp SHA-256; commit `096180b`, `5760d48`.
- Còn dở:
  - Dịch thư viện (1/13 chương tiếng Anh).
  - Chưa kiểm thử VPN thật.
  - `47_perf_modal` Windows 367 → 444 ms.
- Bài học: 04 (lag Windows, emulator), 05, 07, 08, 09.

## 17/11/2026 09:13–~11:40 · Claude, phần cuối do Google Antigravity · v0.0.5 · Sửa lag, công tắc Liquid Glass, Âm lịch
- Đã làm:
  - Viết lại Liquid Glass bất đồng bộ (bản đồ thưa, luồng nền, GPU vẽ lõi); công tắc `lgOn`.
  - Sửa lỗi Âm lịch "mùng 0" (Java/C#/JS); zopfli; selftest 52 bước; đo gfxinfo cũ↔mới.
  - Lượt 1 BUILD_TEST do Claude chạy. Theo TECHNICAL_UPDATE_NOTES, lượt cuối và phát hành do **Antigravity** hoàn tất.
- Kết quả: Note 9 52/52 (giật 1,63%), Android 17 51/52, Android 6 49/52, Windows 51/52 ở cả 5 gói (đều FAIL `46_perf_scroll`, sửa ở 0.0.6).
- Bài học: 04 (lag 0.0.4, mùng 0, Android 17 tự mở lại app), 07 (quy tắc hiệu năng).

## 16/11/2026 21:15–23:29 · Claude · v0.0.4 · Viết lại native hoàn toàn
- Đã làm:
  - Chuyển lõi JS sang Java + C#; Android Java Views không WebView; Windows WinForms không WebView2/IE.
  - Liquid Glass tự vẽ; đối chiếu chéo 3000 lá số / 4000 ngày / 1608 lần Âm→Dương; selftest 44 bước.
- Kết quả: lượt cuối 22:58–23:29 **44/44** trên Note 9, Android 17, Android 6, Windows portable/win7/Setup/MSI/appx; đã phát hành.
- Bài học: 04 (d8 dòng lệnh dài, fitLabel, ClientSize=0…).

## 03/11/2026 15:09–19:28 · v0.0.3 · TLS Android 6, khớp SWF, biểu tượng SVG
- Kết quả: 3 lượt BUILD_TEST; lượt cuối 17:12–17:33 đủ mọi bản sửa và được phát hành; lượt build phát hành cuối 18:01–18:48 (biểu tượng SVG); chạy lại trên Note 9 lúc 19:21.
- Bài học: 04 (CA DigiCert cho Android 6, edge-to-edge Android 15).

## 02/11/2026 · v0.0.2 · Selftest 24 bước, Release tự động
- Kết quả: lượt 6 (15:29–15:52) 24/24 PASS trên Note 9, Android 17, Android 6, WebView2 portable, IE11, Setup, MSI, appx. Bước tạo Release lỗi `git credential fill` và được sửa bằng `PUBLISH_v0.0.2.bat`.
- Bài học: 04 (credential qua stdin).

## 01/11/2026 · v0.0.1 · Bản đầu tiên
- Chuyển phần mềm Flash `Tử Vi Ứng Dụng - Bửu Đình.swf` sang ứng dụng đa nền tảng (WebView), APK chia theo ABI + bộ cài Windows.

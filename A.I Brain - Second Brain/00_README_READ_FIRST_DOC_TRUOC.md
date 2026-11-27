# 00 – BẮT BUỘC ĐỌC TRƯỚC · A.I Brain – Second Brain (Applied Astrology / Tử Vi Ứng Dụng)

> ⚠️ **QUY TẮC BẮT BUỘC**
> 1. Mọi phiên làm việc mới (người, Claude, Google Antigravity hay tác nhân AI khác) **phải đọc hết thư mục này** trước khi sửa code, build, kiểm thử hay phát hành.
> 2. Đọc **theo thứ tự 00 → 12**. Các tệp đánh dấu ★ là tối thiểu phải đọc kỹ.
> 3. Trước khi kết thúc phiên: làm theo `11` (bàn giao), thêm 1 mục vào `12` (nhật ký phiên), ghi bài học vào đúng tệp, rồi cập nhật dòng "Cập nhật lần cuối" ở cuối tệp này.

## Mục lục

| # | Tệp | Nội dung |
|---|---|---|
| 00 | `00_README_READ_FIRST_DOC_TRUOC.md` | ★ Tệp này: quy tắc bắt buộc, mục lục, tóm tắt trạng thái dự án |
| 01 | `01_architecture_kien_truc.md` | ★ Kiến trúc dự án: native Android/Windows, lõi dùng chung, Liquid Glass, dữ liệu, lưu trữ, phiên bản |
| 02 | `02_procedure_quy_trinh.md` | ★ Quy trình làm việc của một bản cập nhật (từ nhận yêu cầu đến bàn giao) |
| 03 | `03_build_release_xay_dung_ban_phat_hanh.md` | ★ Xây dựng bản phát hành: script, các bước, đổi phiên bản, Release, GitHub Pages |
| 04 | `04_technical_lesson_bai_hoc_ky_thuat.md` | ★ Bài học kỹ thuật: lỗi thật đã gặp từ 0.0.2 đến 0.0.6 và cách sửa |
| 05 | `05_testing_kiem_tra.md` | Quy trình kiểm tra: selftest 54 bước, đo hiệu năng, thiết bị, đọc kết quả |
| 06 | `06_tools_used_cong_cu_su_dung.md` | Công cụ sử dụng: đường dẫn, phiên bản, dùng vào việc gì |
| 07 | `07_performance_rules_cac_quy_tac_thuc_hien.md` | ★ Các quy tắc thực hiện: hiệu năng, mã nguồn, bảo mật, tài liệu |
| 08 | `08_ai_session_tips_meo_su_dung_phien_lam_viec_voi_ai.md` | Mẹo cho phiên làm việc với AI (Claude từ xa, máy ảo, điều khiển màn hình) |
| 09 | `09_A.I._agent orchestration_dieu_phoi_tac_nhan.md` | Điều phối tác nhân AI: Claude ↔ Google Antigravity (`/swarm`), chia việc, rà soát |
| 10 | `10_project_directory_structure_cau_truc_thu_muc_du_an.md` | Cấu trúc thư mục dự án và thư mục build |
| 11 | `11_project_handover_process_quy_trinh_ban_giao_du_an.md` | ★ Quy trình bàn giao: checklist khi xong bản, khi dừng giữa chừng, khi chuyển giữa các tác nhân |
| 12 | `12_session log_nhat_ky_phien_lam_viec.md` | ★ Nhật ký phiên làm việc (mới nhất trên cùng) – đọc mục đầu tiên để biết phiên trước dừng ở đâu |

## Trạng thái dự án (26/11/2026)

- **Phiên bản hiện tại: v0.0.7 – Yomi-Applied Astrology** (Yomi-Tử Vi Ứng Dụng).
  - **Repo mới:** https://github.com/YomiHub-Project/Applied-Astrology-T-Vi- (chuyển từ `kiritokmn1403/…`, GitHub chuyển hướng link cũ). Release: `…/releases/tag/v0.0.7`.
  - **Website (từ 27/11/2026):** https://yomihub-project.github.io/Yomi-Website/applied-astrology/ – 4 trang: Trang Chủ `index.html`, **Tải Xuống `download.html`** (12 link tải), **Hướng Dẫn Sử Dụng `guide.html`**, Chính Sách `privacy.html`. Mã nguồn web ở repo `YomiHub-Project/Yomi-Website` › `applied-astrology/`. Địa chỉ cũ `yomihub-project.github.io/Applied-Astrology-T-Vi-/` (và `#download`) tự chuyển hướng (`docs/index.html`, `docs/privacy.html` chỉ còn là trang chuyển hướng).
  - Tệp phát hành `Yomi-AppliedAstrology-0.0.7-*` (12 tệp), SHA-256 11/11 OK. Package/thư mục cài/`AppliedAstrology.exe`/khóa lưu trữ **không đổi**.
- **Kiểm thử 0.0.7 (lượt 2 = bản phát hành):** Note 9, Android 17, Android 6.0 **56/56**; Windows portable/Win7/Setup/MSI/appx **55/56** – chỉ `46_perf_scroll` khi máy chậm (0.0.6 cùng lúc cũng không đạt; cùng lượt 0.0.6 ↔ 0.0.7 tương đương). Chi tiết: `TECHNICAL_UPDATE_NOTES.md` phần v0.0.7.
- **Đã gỡ** thẻ "Mạng & VPN" (Kiệt yêu cầu bỏ hết công cụ mạng) – không thêm lại.
- **Việc đang làm dở:** Antigravity dịch dần thư viện 611 bài → `translations/` (`translations/PROGRESS.md`); hạn mức mô hình Antigravity ~11% (làm mới 01/12/2026). Bản dịch chưa đóng gói vào app.
- **Việc còn lại / ý tưởng bản sau:**
  - Tạo dư địa cho cuộn Windows dưới tải (`ScrollWindowEx` / ít điều khiển hơn) để `46_perf_scroll` đạt cả khi máy bận.
  - Tích hợp bản dịch thư viện theo kiểu tải khi cần.
  - Bản 0.0.8: đặt `$PrevPre = "Yomi-AppliedAstrology"` trong script (xem `03` §7).
- **Cấu trúc thư mục đã sắp xếp lại ở 0.0.7:** `build_scripts/archive/`, `reports/`, `_scratch/` (xem `10`).

## Người dùng & cách giao tiếp

- Chủ dự án: **Kiệt** (GitHub `kiritokmn1403`; repo thuộc tổ chức `YomiHub-Project` từ 0.0.7). Luôn trả lời và ghi tài liệu **bằng tiếng Việt**.
- Mỗi lần nhận yêu cầu cập nhật: **tóm tắt lại toàn bộ yêu cầu bằng tiếng Việt và chờ xác nhận** trước khi sửa code.
- Kiệt muốn:
  - Thấy rõ tiến trình làm việc.
  - Có ghi tiến độ khoảng 5 phút/lần.
  - Nhận ảnh chụp và video kiểm thử.
  - Nhận tệp cài đặt khi xong.
  - Có thống kê "tính năng mới / lỗi đã sửa so với bản trước".
- Thông tin riêng tư (email, token, mật khẩu) **không bao giờ** ghi vào tài liệu, script hay commit.

Cập nhật lần cuối: 27/11/2026 – Claude: chuyển website sang Yomi-Website/applied-astrology (thêm Tải Xuống + Hướng Dẫn), sửa 00, 01, 02, 03 §3–5 §8, 04 §8, 07, 08 §9, 09, 10, 11, 12.
(Trước đó 26/11/2026 v0.0.7: đổi tên Yomi-, repo YomiHub-Project, sắp xếp thư mục, bài học 0.0.7.)

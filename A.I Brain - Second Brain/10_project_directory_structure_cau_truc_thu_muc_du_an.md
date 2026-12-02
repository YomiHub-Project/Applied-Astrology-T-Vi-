# 10 – Cấu trúc thư mục dự án

## 1. Thư mục dự án (repo GitHub `YomiHub-Project/Applied-Astrology-T-Vi-`, trước 0.0.7: `kiritokmn1403/…`)
`D:\A.I Project\A.I Project - Applied Astrology (Tử Vi Ứng Dụng)\Applied Astrology (Tử Vi)\Applied Astrology (Tử Vi)\`

```
├─ A.I Brain - Second Brain/      ← bộ nhớ dự án, 13 tệp 00–12 (đọc 00 trước tiên)
├─ src/
│  ├─ android/
│  │  ├─ AndroidManifest.xml       (versionName; versionCode điền lúc build)
│  │  ├─ java/com/appliedastrology/tuvi/        MainActivity, Screens, Ui, ChartViews, MonthView, GlassViews,
│  │  │                                         Updates, TlsCompat, ApkProvider, NativeCore, Host, SelfTest
│  │  ├─ java/com/appliedastrology/tuvi/core/   lõi dùng chung: Lunar, Engine, Cal, Json, Fold, Library, I18n, Assistant, Theme, Glass
│  │  ├─ java/io/nayuki/qrcodegen/              thư viện QR
│  │  ├─ jni/aacore.c                           libaacore.so (tìm kiếm)
│  │  ├─ certs/ , res/                          CA cho Android 6, biểu tượng
│  ├─ windows/                     Core.cs, Core2.cs (lõi), WinMain/WinScreens/WinUi/WinHost/WinSelfTest.cs,
│  │                               Setup.cs, Qr.cs, app.manifest, App.config, AppxManifest.template.xml, appx_assets/,
│  │                               Install-AppliedAstrology-appx.bat
│  ├─ web/                         engine JS gốc 0.0.3 = CHUẨN ĐỐI CHIẾU (js/, data/ thư viện + dữ liệu, css/) – KHÔNG XÓA
│  ├─ legacy_0.0.3/                mã Windows WebView2 cũ (tham khảo)
│  ├─ webx/                        (trống)
│  └─ shared/                      SINH LÚC BUILD (gitignore): data/lib, data/lang, langs.json, changelog.json
├─ tools/                          build_native_data.js, zip_recompress.js, zopfli_vendor/, i18n_v3…v7/, i18n_src/, make_icons_v7.py,
│                                  changelog_v4…v7.json, swf_extract/, tests/ (+ tests/native/ bộ đối chiếu)
├─ translations/                   (0.0.6, Antigravity) glossary.json, PROGRESS.md, lib/<mã>/NN.json – chưa đóng gói
├─ docs/                           RELEASE_NOTES_<ver>.md; index.html + privacy.html = trang CHUYỂN HƯỚNG (27/11/2026) sang
│                                  repo Yomi-Website › applied-astrology/ (index, download, guide, privacy, assets/aa.css|aa.js)
├─ assets/                         (0.0.7) yomi_logo_source.png (logo Yomi gốc), logo.svg (vector), logo_*.png, app_icon.ico (8 cỡ)
├─ output/<ver>/                   tệp cài đặt + SHA256SUMS (0.0.1 … 0.0.6) – được commit
├─ test_reports/<ver>/             TEST_REPORT.md, all_results.json, perf_compare*.json, native_crosscheck.txt,
│                                  android/<thiết bị>/selftest/*.png, windows/<gói>/*.png, *.mp4 (mp4 được commit từ 02/12/2026),
│                                  videos/ (video từ D:\yh\aa00N), crosscheck/, portable_runs/<lần chạy>/ (app.log, store.json)
│  ├─ 0.0.6_round1/, 0.0.7_round1/, 0.0.7_windows_retest/   lượt kiểm thử phụ
│  └─ build_logs/                  bản sao build_logs/ (log build + kiểm thử 0.0.2 → 0.0.7, đã lọc thông tin cá nhân)
├─ legacy/0.0.1/                   (02/12/2026) mã nguồn bản 0.0.1 (WebView), không kèm keystore
├─ build_logs/                     build_<ver>_<ngày>_<giờ>.log, status.json (gitignore)
├─ screenshots/                    ảnh minh họa cũ cho README
├─ .github/workflows/scala.yml     do Kiệt thêm trên github.com (16/11/2026)
├─ build_release_<ver>.ps1 + BUILD_ONLY_/BUILD_TEST_/BUILD_/PUBLISH_v<ver>.bat   CHỈ bản hiện tại (0.0.7)
├─ build_scripts/archive/          (0.0.7) script + .bat của 0.0.2 → 0.0.6
├─ reports/work_progress/          (0.0.7) WORK_PROGRESS_v0.0.4 … v0.0.7.md
├─ reports/antigravity/            (0.0.7) AG_REPORT_v<ver>.md của các bản đã xong (bản đang làm để ở gốc tới khi xong)
├─ README.md, CHANGELOG.md, LICENSE (GPL-3.0)
├─ TECHNICAL_UPDATE_NOTES.md       nhật ký kỹ thuật mọi bản (0.0.1 → 0.0.7)
├─ AG_REPORT_v<ver>.md, AG_DRAFT_*.md   báo cáo/nháp của Antigravity cho bản đang làm (AG_DRAFT_* gitignore)
└─ _scratch/                       (gitignore) tệp phụ trợ thủ công cũ (_note9_*, _check_ie11.bat) + 2 thư mục trống cũ
```
- `.gitignore`: `build_logs/`, `*.jks`, `*.pfx`, `*.idsig`, `*.mp4`, `src/shared/`, `__pycache__/`, `src/web/qa_selftest.html`, `_scratch/`, `AG_DRAFT_*.md`.

## 2. Thư mục build & công cụ (`D:\yh` = junction tới `D:\A.I Project\yh`)
```
D:\yh\
├─ aa006\                build 0.0.6: stage\ (bị xóa mỗi lần build), crosscheck\, android\, windows\, test_* …
├─ aa002 … aa005\        build các bản trước
├─ aa002_keys\           KHÓA KÝ (jks, pfx, mật khẩu) – không bao giờ commit/in ra
├─ aa006_refs\           repo tham chiếu clone nông (liquid-glass, LunarCalendar, aniyomi, mangayomi, Nekoyomi…)
├─ tools\                android-sdk, jdk, wix314, nuget, ffmpeg-9.0.2…, git, scrcpy, flutter, mingw64, cargo, rustup
├─ aa007\                build 0.0.7 (+ shots_note9\ ảnh chọn gửi Kiệt)
├─ aa007_progress.sh     ghi tiến độ vào reports/work_progress/WORK_PROGRESS_v0.0.7.md
├─ aa_archive\<bản>\     (0.0.7) gói đồng bộ tgz + tệp phụ của từng bản; brain\ bản sao A.I Brain
├─ (D:\yh dùng chung với dự án YomiHub – chỉ đụng tệp tiền tố aa)
└─ avd\, build*\, emu*.log, *.zip …        phụ trợ/lịch sử
```

## 3. Các thư mục khác được chia sẻ trong phiên
- `D:\A.I Project\A.I Project - Applied Astrology (Tử Vi Ứng Dụng)\`: chứa thư mục dự án + `Tử Vi Ứng Dụng - Bửu Đình.swf` (25 MB, nguồn nội dung gốc).
- `D:\A.I Project\GitHub\`: các repo tham chiếu khác của Kiệt (PdfBox-Android, QR-Code-generator, onedrive-sync…).
- `D:\A.I Project\Claude outputs\`: ảnh/tệp xuất từ các phiên Claude cho nhiều dự án.
- Emulator: `C:\Users\<user>\AppData\Local\Android\Sdk\emulator`.

## 4. Đường dẫn trên điện thoại (Android)
- Dữ liệu app: SharedPreferences `aa_store`.
- Kết quả selftest: `/sdcard/Android/data/com.appliedastrology.tuvi/files/selftest/` (`results.json`, `steps.jsonl`, `NN_<bước>.png`).

## Máy của Kiệt sau đợt dọn 02/12/2026
- Bản sao repo trên máy dùng **sparse-checkout** (`git sparse-checkout list`): KHÔNG có `output/0.0.1–0.0.6`, `test_reports/0.0.2–0.0.6`, `test_reports/0.0.6_round1`, `legacy/`, `build_scripts/archive/` – các thư mục này vẫn đủ trên GitHub. Cần xem lại: `git sparse-checkout add` hoặc đọc trên github.com. Không dùng `git sparse-checkout disable` trừ khi cần (sẽ tải lại ~1 GB).
- Đã xóa: `D:\yh\aa002`…`aa006` (thư mục build cũ), `D:\yh\aa_archive\0.0.3|0.0.5|0.0.6`, thư mục bản 0.0.1 `…\Applied Astrology (Tử Vi)\A.I Project - Tử Vi Ứng Dụng`, build log 0.0.2–0.0.6 trong `build_logs/`.
- Giữ: `D:\yh\aa002_keys` (khóa ký, + `old_v0.0.1\appliedastrology.jks` của bản 0.0.1), `D:\yh\aa007`, `aa007_assets`, `aa006_refs` (repo tham khảo + script dịch), `aa_archive\0.0.7`, `aa_archive\brain`, tệp `.swf` gốc.

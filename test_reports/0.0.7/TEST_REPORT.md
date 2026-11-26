# Yomi-Applied Astrology 0.0.7 - Test report (2026-11-26 11:09)

| Target | Engine / Device | Passed | Notes |
|---|---|---|---|
| android_device_SM-N960N | Native Android Views (no WebView) Android 10 (API 29) arm64-v8a samsung SM-N960N | 56/56 |  |
| android_emulator_Medium_Phone_API_37.0 | Native Android Views (no WebView) Android 17 (API 37) x86_64 Google sdk_gphone64_x86_64 | 56/56 |  |
| android_emulator_OOS_Android6_API23 | Native Android Views (no WebView) Android 6.0 (API 23) x86_64 unknown Android SDK built for x86_64 | 56/56 |  |
| windows_portable_native | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  KIRITOKMN_LAP | 55/56 | 46_perf_scroll |
| windows_portable_compat_win7 | Native WinForms + GDI+ (no WebView2/IE) [compat win7] Windows 11 Pro (build 26300) 64-bit  KIRITOKMN_LAP | 55/56 | 46_perf_scroll |
| windows_no_browser_modules |  | 1/1 |  |
| windows_setup_exe | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  KIRITOKMN_LAP | 55/56 | 46_perf_scroll |
| windows_setup_shortcuts |  | 1/1 |  |
| windows_msi_x64 | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  KIRITOKMN_LAP | 55/56 | 46_perf_scroll |
| windows_appxbundle | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  KIRITOKMN_LAP | 55/56 | 46_perf_scroll |

## Performance (dumpsys gfxinfo, Settings screen, 12 swipes)

| Device | Version | Frames | Janky | p50 | p90 | p99 |
|---|---|---|---|---|---|---|
| device_SM-N960N | 0.0.6 | 647 | 48 (7.42%) | 7 ms | 13 ms | 21 ms |
| device_SM-N960N | 0.0.7 | 675 | 9 (1.33%) | 7 ms | 12 ms | 17 ms |
| emulator_Medium_Phone_API_37.0 | 0.0.6 | 585 | 54 (9.23%) | 30 ms | 42 ms | 69 ms |
| emulator_Medium_Phone_API_37.0 | 0.0.7 | 603 | 22 (3.65%) | 17 ms | 30 ms | 44 ms |
| emulator_OOS_Android6_API23 | 0.0.6 | 623 | 1 (0.16%) |  ms | 10 ms | 12 ms |
| emulator_OOS_Android6_API23 | 0.0.7 | 635 | 49 (7.72%) |  ms | 11 ms | 21 ms |

## Windows performance (0.0.6 portable vs 0.0.7 portable, same machine)

| Step | 0.0.6 | 0.0.7 |
|---|---|---|
| 10_search | results=599 561ms | results=599 599ms |
| 46_perf_scroll | frames=60 avg=60.0ms p90=67.8ms max=72.4ms settle=108.3ms bgBuilds=194 held=1044 range=11740px cards=120 | frames=60 avg=61.4ms p90=70.1ms max=75.2ms settle=106.8ms bgBuilds=194 held=1044 range=11740px cards=120 |
| 47_perf_modal | open+paint=148ms size=620x712 liquid=True | open+paint=146ms size=620x712 liquid=True |
| 48_perf_tabs | max=1011ms chart=372ms calendar=1011ms library=483ms assistant=206ms saved=78ms settings=342ms about=374ms  | max=931ms chart=388ms calendar=931ms library=408ms assistant=222ms saved=97ms settings=359ms about=375ms  |
| 49_perf_settings | applySettings=410ms/433ms resize=530ms nebula=22ms builds=10 | applySettings=437ms/365ms resize=574ms nebula=20ms builds=10 |
| 51_perf_memory | managed=36MB workingSet=133MB private=107MB bgBuilds=554 | managed=36MB workingSet=133MB private=107MB bgBuilds=554 |

# Yomi-Applied Astrology 0.0.7 - Test report (2026-11-26 10:25)

| Target | Engine / Device | Passed | Notes |
|---|---|---|---|
| android_device_SM-N960N | Native Android Views (no WebView) Android 10 (API 29) arm64-v8a samsung SM-N960N | 56/56 |  |
| android_emulator_Medium_Phone_API_37.0 | Native Android Views (no WebView) Android 17 (API 37) x86_64 Google sdk_gphone64_x86_64 | 56/56 |  |
| android_emulator_OOS_Android6_API23 | Native Android Views (no WebView) Android 6.0 (API 23) x86_64 unknown Android SDK built for x86_64 | 56/56 |  |
| windows_portable_native | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  KIRITOKMN_LAP | 55/56 | 46_perf_scroll |
| windows_portable_compat_win7 | Native WinForms + GDI+ (no WebView2/IE) [compat win7] Windows 11 Pro (build 26300) 64-bit  KIRITOKMN_LAP | 56/56 |  |
| windows_no_browser_modules |  | 1/1 |  |
| windows_setup_exe | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  KIRITOKMN_LAP | 56/56 |  |
| windows_setup_shortcuts |  | 1/1 |  |
| windows_msi_x64 | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  KIRITOKMN_LAP | 56/56 |  |
| windows_appxbundle | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  KIRITOKMN_LAP | 56/56 |  |

## Performance (dumpsys gfxinfo, Settings screen, 12 swipes)

| Device | Version | Frames | Janky | p50 | p90 | p99 |
|---|---|---|---|---|---|---|
| device_SM-N960N | 0.0.6 | 673 | 45 (6.69%) | 7 ms | 14 ms | 22 ms |
| device_SM-N960N | 0.0.7 | 669 | 48 (7.17%) | 7 ms | 15 ms | 20 ms |
| emulator_Medium_Phone_API_37.0 | 0.0.6 | 586 | 23 (3.92%) | 17 ms | 28 ms | 46 ms |
| emulator_Medium_Phone_API_37.0 | 0.0.7 | 563 | 21 (3.73%) | 17 ms | 26 ms | 48 ms |
| emulator_OOS_Android6_API23 | 0.0.6 | 624 | 49 (7.85%) |  ms | 9 ms | 21 ms |
| emulator_OOS_Android6_API23 | 0.0.7 | 627 | 1 (0.16%) |  ms | 8 ms | 10 ms |

## Windows performance (0.0.6 portable vs 0.0.7 portable, same machine)

| Step | 0.0.6 | 0.0.7 |
|---|---|---|
| 10_search | results=599 469ms | results=599 518ms |
| 46_perf_scroll | frames=60 avg=37.6ms p90=43.7ms max=47.9ms settle=77.3ms bgBuilds=194 held=1044 range=11740px cards=120 | frames=60 avg=68.2ms p90=90.4ms max=107.7ms settle=141.3ms bgBuilds=194 held=1044 range=11740px cards=120 |
| 47_perf_modal | open+paint=113ms size=620x712 liquid=True | open+paint=186ms size=620x712 liquid=True |
| 48_perf_tabs | max=567ms chart=259ms calendar=567ms library=300ms assistant=142ms saved=59ms settings=262ms about=240ms  | max=828ms chart=341ms calendar=828ms library=455ms assistant=209ms saved=72ms settings=385ms about=383ms  |
| 49_perf_settings | applySettings=319ms/320ms resize=385ms nebula=19ms builds=10 | applySettings=350ms/375ms resize=532ms nebula=23ms builds=10 |
| 51_perf_memory | managed=36MB workingSet=129MB private=104MB bgBuilds=554 | managed=36MB workingSet=136MB private=109MB bgBuilds=564 |

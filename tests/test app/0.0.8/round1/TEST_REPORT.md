# Yomi-Applied Astrology 0.0.8 - Test report (2026-12-07 11:05)

| Target | Engine / Device | Passed | Notes |
|---|---|---|---|
| android_device_SM-N960N | Native Android Views (no WebView) Android 10 (API 29) arm64-v8a samsung SM-N960N | 57/57 |  |
| android_emulator_Medium_Phone_API_37.0 | Native Android Views (no WebView) Android 17 (API 37) x86_64 Google sdk_gphone64_x86_64 | 57/57 |  |
| android_emulator_OOS_Android6_API23 | Native Android Views (no WebView) Android 6.0 (API 23) x86_64 unknown Android SDK built for x86_64 | 57/57 |  |
| windows_portable_native | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  <pc-name> | 57/57 |  |
| windows_portable_compat_win7 | Native WinForms + GDI+ (no WebView2/IE) [compat win7] Windows 11 Pro (build 26300) 64-bit  <pc-name> | 57/57 |  |
| windows_no_browser_modules |  | 1/1 |  |
| windows_setup_exe | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  <pc-name> | 57/57 |  |
| windows_setup_shortcuts |  | 1/1 |  |
| windows_msi_x64 | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  <pc-name> | 57/57 |  |
| windows_appxbundle | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  <pc-name> | 57/57 |  |

## Performance (dumpsys gfxinfo, Settings screen, 12 swipes)

| Device | Version | Frames | Janky | p50 | p90 | p99 |
|---|---|---|---|---|---|---|
| device_SM-N960N | 0.0.7 | 675 | 81 (12%) | 6 ms | 17 ms | 21 ms |
| device_SM-N960N | 0.0.8 | 672 | 59 (8.78%) | 7 ms | 15 ms | 19 ms |
| emulator_Medium_Phone_API_37.0 | 0.0.7 | 533 | 41 (7.69%) | 24 ms | 34 ms | 57 ms |
| emulator_Medium_Phone_API_37.0 | 0.0.8 | 565 | 10 (1.77%) | 25 ms | 30 ms | 42 ms |
| emulator_OOS_Android6_API23 | 0.0.7 | 629 | 0 (0%) |  ms | 7 ms | 10 ms |
| emulator_OOS_Android6_API23 | 0.0.8 | 632 | 48 (7.59%) |  ms | 9 ms | 20 ms |

## Windows performance (0.0.7 portable vs 0.0.8 portable, same machine)

| Step | 0.0.7 | 0.0.8 |
|---|---|---|
| 10_search | results=599 441ms | results=599 483ms |
| 46_perf_scroll | frames=60 avg=37.2ms p90=43.6ms max=51.9ms settle=86.3ms bgBuilds=194 held=1044 range=11740px cards=120 | frames=60 avg=35.4ms p90=41.5ms max=52.8ms settle=80.3ms bgBuilds=194 held=1044 range=11740px cards=120 fast=59 |
| 47_perf_modal | open+paint=127ms size=620x712 liquid=True | open+paint=127ms size=620x712 liquid=True |
| 48_perf_tabs | max=526ms chart=225ms calendar=526ms library=271ms assistant=135ms saved=48ms settings=213ms about=265ms  | max=476ms chart=197ms calendar=476ms library=284ms assistant=168ms saved=62ms settings=226ms about=224ms  |
| 49_perf_settings | applySettings=232ms/239ms resize=376ms nebula=19ms builds=10 | applySettings=242ms/248ms resize=377ms nebula=23ms builds=10 |
| 51_perf_memory | managed=36MB workingSet=126MB private=102MB bgBuilds=554 | managed=36MB workingSet=137MB private=112MB bgBuilds=553 |

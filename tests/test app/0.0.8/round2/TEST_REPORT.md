# Yomi-Applied Astrology 0.0.8 - Test report (2026-12-07 11:40)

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
| device_SM-N960N | 0.0.7 | 673 | 5 (0.74%) | 6 ms | 11 ms | 15 ms |
| device_SM-N960N | 0.0.8 | 674 | 4 (0.59%) | 7 ms | 11 ms | 15 ms |
| emulator_Medium_Phone_API_37.0 | 0.0.7 | 551 | 12 (2.18%) | 17 ms | 19 ms | 25 ms |
| emulator_Medium_Phone_API_37.0 | 0.0.8 | 545 | 12 (2.2%) | 17 ms | 20 ms | 29 ms |
| emulator_OOS_Android6_API23 | 0.0.7 | 627 | 0 (0%) |  ms | 7 ms | 10 ms |
| emulator_OOS_Android6_API23 | 0.0.8 | 630 | 47 (7.46%) |  ms | 9 ms | 20 ms |

## Windows performance (0.0.7 portable vs 0.0.8 portable, same machine)

| Step | 0.0.7 | 0.0.8 |
|---|---|---|
| 10_search | results=599 435ms | results=599 454ms |
| 46_perf_scroll | frames=60 avg=36.5ms p90=44.1ms max=51.7ms settle=80.0ms bgBuilds=194 held=1044 range=11740px cards=120 | frames=60 avg=35.0ms p90=43.1ms max=46.9ms settle=79.0ms bgBuilds=194 held=1044 range=11740px cards=120 fast=59 |
| 47_perf_modal | open+paint=117ms size=620x712 liquid=True | open+paint=108ms size=620x712 liquid=True |
| 48_perf_tabs | max=514ms chart=212ms calendar=514ms library=283ms assistant=143ms saved=50ms settings=203ms about=224ms  | max=477ms chart=195ms calendar=477ms library=269ms assistant=139ms saved=51ms settings=218ms about=219ms  |
| 49_perf_settings | applySettings=226ms/229ms resize=344ms nebula=21ms builds=10 | applySettings=245ms/241ms resize=381ms nebula=19ms builds=10 |
| 51_perf_memory | managed=36MB workingSet=130MB private=106MB bgBuilds=554 | managed=36MB workingSet=130MB private=106MB bgBuilds=553 |

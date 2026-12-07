# Yomi-Applied Astrology 0.0.8 - Test report (2026-12-07 12:16)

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
| windows_msi_x64 | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  <pc-name> | 55/57 | 30_update_check, 31_update_download |
| windows_appxbundle | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  <pc-name> | 57/57 |  |

## Performance (dumpsys gfxinfo, Settings screen, 12 swipes)

| Device | Version | Frames | Janky | p50 | p90 | p99 |
|---|---|---|---|---|---|---|
| device_SM-N960N | 0.0.7 | 673 | 52 (7.73%) | 7 ms | 14 ms | 21 ms |
| device_SM-N960N | 0.0.8 | 671 | 12 (1.79%) | 7 ms | 12 ms | 17 ms |
| emulator_Medium_Phone_API_37.0 | 0.0.7 | 545 | 13 (2.39%) | 17 ms | 18 ms | 19 ms |
| emulator_Medium_Phone_API_37.0 | 0.0.8 | 542 | 14 (2.58%) | 18 ms | 22 ms | 27 ms |
| emulator_OOS_Android6_API23 | 0.0.7 | 627 | 0 (0%) |  ms | 7 ms | 10 ms |
| emulator_OOS_Android6_API23 | 0.0.8 | 633 | 49 (7.74%) |  ms | 9 ms | 21 ms |

## Windows performance (0.0.7 portable vs 0.0.8 portable, same machine)

| Step | 0.0.7 | 0.0.8 |
|---|---|---|
| 10_search | results=599 471ms | results=599 450ms |
| 46_perf_scroll | frames=60 avg=37.2ms p90=44.6ms max=52.7ms settle=84.5ms bgBuilds=194 held=1044 range=11740px cards=120 | frames=60 avg=35.5ms p90=40.2ms max=46.3ms settle=96.2ms bgBuilds=194 held=1044 range=11740px cards=120 fast=59 |
| 47_perf_modal | open+paint=149ms size=620x712 liquid=True | open+paint=147ms size=620x712 liquid=True |
| 48_perf_tabs | max=506ms chart=205ms calendar=506ms library=272ms assistant=136ms saved=51ms settings=202ms about=216ms  | max=478ms chart=202ms calendar=478ms library=258ms assistant=143ms saved=50ms settings=222ms about=216ms  |
| 49_perf_settings | applySettings=230ms/234ms resize=337ms nebula=21ms builds=10 | applySettings=238ms/242ms resize=369ms nebula=21ms builds=10 |
| 51_perf_memory | managed=36MB workingSet=130MB private=106MB bgBuilds=554 | managed=36MB workingSet=130MB private=106MB bgBuilds=553 |

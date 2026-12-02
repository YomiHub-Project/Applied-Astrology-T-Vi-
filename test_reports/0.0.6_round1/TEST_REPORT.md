# Applied Astrology 0.0.6 - Test report (2026-11-18 18:01)

| Target | Engine / Device | Passed | Notes |
|---|---|---|---|
| android_device_SM-N960N | Native Android Views (no WebView) Android 10 (API 29) arm64-v8a samsung SM-N960N | 54/54 |  |
| android_emulator_Medium_Phone_API_37.0 | Native Android Views (no WebView) Android 17 (API 37) x86_64 Google sdk_gphone64_x86_64 | 53/54 | 46_perf_scroll |
| android_emulator_OOS_Android6_API23 | Native Android Views (no WebView) Android 6.0 (API 23) x86_64 unknown Android SDK built for x86_64 | 54/54 |  |
| windows_portable_native | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  KIRITOKMN_LAP | 53/54 | 46_perf_scroll |
| windows_portable_compat_win7 | Native WinForms + GDI+ (no WebView2/IE) [compat win7] Windows 11 Pro (build 26300) 64-bit  KIRITOKMN_LAP | 53/54 | 46_perf_scroll |
| windows_no_browser_modules |  | 1/1 |  |
| windows_setup_exe | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  KIRITOKMN_LAP | 53/54 | 46_perf_scroll |
| windows_msi_x64 | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  KIRITOKMN_LAP | 53/54 | 46_perf_scroll |
| windows_appxbundle | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  KIRITOKMN_LAP | 53/54 | 46_perf_scroll |

## Performance (dumpsys gfxinfo, Settings screen, 12 swipes)

| Device | Version | Frames | Janky | p50 | p90 | p99 |
|---|---|---|---|---|---|---|
| device_SM-N960N | 0.0.5 | 669 | 48 (7.17%) | 6 ms | 14 ms | 22 ms |
| device_SM-N960N | 0.0.6 | 669 | 9 (1.35%) | 7 ms | 12 ms | 17 ms |
| emulator_Medium_Phone_API_37.0 | 0.0.5 | 221 | 220 (99.55%) | 89 ms | 150 ms | 250 ms |
| emulator_Medium_Phone_API_37.0 | 0.0.6 | 157 | 154 (98.09%) | 105 ms | 150 ms | 300 ms |
| emulator_OOS_Android6_API23 | 0.0.5 | 409 | 408 (99.76%) |  ms | 93 ms | 101 ms |
| emulator_OOS_Android6_API23 | 0.0.6 | 424 | 424 (100%) |  ms | 93 ms | 101 ms |

## Windows performance (0.0.5 portable vs 0.0.6 portable, same machine)

| Step | 0.0.5 | 0.0.6 |
|---|---|---|
| 10_search | results=599 2312ms | results=599 597ms |
| 46_perf_scroll | frames=60 avg=109.0ms p90=133.2ms max=146.3ms bgBuilds=469 range=11698px | frames=60 avg=97.0ms p90=111.1ms max=122.6ms bgBuilds=466 range=11740px cards=120 |
| 47_perf_modal | open+paint=254ms size=620x712 liquid=True | open+paint=380ms size=620x712 liquid=True |
| 48_perf_tabs | max=2251ms chart=363ms calendar=846ms library=2251ms assistant=196ms saved=79ms settings=362ms about=293ms  | max=821ms chart=369ms calendar=821ms library=449ms assistant=244ms saved=104ms settings=513ms about=425ms  |
| 49_perf_settings | applySettings=394ms/390ms resize=478ms nebula=26ms builds=10 | applySettings=429ms/427ms resize=498ms nebula=25ms builds=10 |
| 51_perf_memory | managed=36MB workingSet=141MB private=115MB bgBuilds=829 | managed=36MB workingSet=129MB private=104MB bgBuilds=826 |

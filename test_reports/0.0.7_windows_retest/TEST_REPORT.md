# Yomi-Applied Astrology 0.0.7 - Test report (2026-11-26 11:29)

| Target | Engine / Device | Passed | Notes |
|---|---|---|---|
| windows_portable_native | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  KIRITOKMN_LAP | 55/56 | 46_perf_scroll |
| windows_portable_compat_win7 | Native WinForms + GDI+ (no WebView2/IE) [compat win7] Windows 11 Pro (build 26300) 64-bit  KIRITOKMN_LAP | 56/56 |  |
| windows_no_browser_modules |  | 1/1 |  |
| windows_setup_exe | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  KIRITOKMN_LAP | 55/56 | 46_perf_scroll |
| windows_setup_shortcuts |  | 1/1 |  |
| windows_msi_x64 | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  KIRITOKMN_LAP | 55/56 | 46_perf_scroll |
| windows_appxbundle | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  KIRITOKMN_LAP | 55/56 | 46_perf_scroll |

## Windows performance (0.0.6 portable vs 0.0.7 portable, same machine)

| Step | 0.0.6 | 0.0.7 |
|---|---|---|
| 10_search | results=599 612ms | results=599 568ms |
| 46_perf_scroll | frames=60 avg=64.4ms p90=68.9ms max=74.7ms settle=122.6ms bgBuilds=194 held=1044 range=11740px cards=120 | frames=60 avg=60.4ms p90=67.9ms max=76.3ms settle=118.8ms bgBuilds=194 held=1044 range=11740px cards=120 |
| 47_perf_modal | open+paint=148ms size=620x712 liquid=True | open+paint=144ms size=620x712 liquid=True |
| 48_perf_tabs | max=952ms chart=303ms calendar=952ms library=508ms assistant=208ms saved=93ms settings=376ms about=359ms  | max=885ms chart=409ms calendar=885ms library=396ms assistant=174ms saved=84ms settings=371ms about=419ms  |
| 49_perf_settings | applySettings=354ms/360ms resize=452ms nebula=23ms builds=10 | applySettings=416ms/442ms resize=555ms nebula=22ms builds=10 |
| 51_perf_memory | managed=36MB workingSet=132MB private=106MB bgBuilds=554 | managed=36MB workingSet=132MB private=106MB bgBuilds=578 |

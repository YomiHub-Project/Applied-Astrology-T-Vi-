# Yomi-Applied Astrology 0.0.8 - Test report (2026-12-07 12:31)

| Target | Engine / Device | Passed | Notes |
|---|---|---|---|
| windows_portable_native | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  <pc-name> | 57/57 |  |
| windows_portable_compat_win7 | Native WinForms + GDI+ (no WebView2/IE) [compat win7] Windows 11 Pro (build 26300) 64-bit  <pc-name> | 57/57 |  |
| windows_no_browser_modules |  | 1/1 |  |
| windows_setup_exe | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  <pc-name> | 57/57 |  |
| windows_setup_shortcuts |  | 1/1 |  |
| windows_msi_x64 | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  <pc-name> | 57/57 |  |
| windows_appxbundle | Native WinForms + GDI+ (no WebView2/IE) Windows 11 Pro (build 26300) 64-bit  <pc-name> | 57/57 |  |

## Windows performance (0.0.7 portable vs 0.0.8 portable, same machine)

| Step | 0.0.7 | 0.0.8 |
|---|---|---|
| 10_search | results=599 443ms | results=599 443ms |
| 46_perf_scroll | frames=60 avg=38.2ms p90=46.2ms max=53.2ms settle=74.8ms bgBuilds=194 held=1036 range=11740px cards=120 | frames=60 avg=35.9ms p90=42.4ms max=47.0ms settle=75.5ms bgBuilds=194 held=1044 range=11740px cards=120 fast=59 |
| 47_perf_modal | open+paint=168ms size=620x712 liquid=True | open+paint=138ms size=620x712 liquid=True |
| 48_perf_tabs | max=468ms chart=206ms calendar=468ms library=270ms assistant=130ms saved=47ms settings=205ms about=223ms  | max=475ms chart=204ms calendar=475ms library=265ms assistant=136ms saved=49ms settings=224ms about=216ms  |
| 49_perf_settings | applySettings=222ms/222ms resize=337ms nebula=19ms builds=10 | applySettings=240ms/250ms resize=364ms nebula=19ms builds=10 |
| 51_perf_memory | managed=36MB workingSet=136MB private=112MB bgBuilds=541 | managed=36MB workingSet=130MB private=105MB bgBuilds=553 |

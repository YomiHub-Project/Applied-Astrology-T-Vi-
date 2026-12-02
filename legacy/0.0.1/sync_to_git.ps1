$srcDir = "d:\A.I Project\A.I Project - Tử Vi Ứng Dụng"
$dstDir = "D:\A.I Project\A.I Project - Applied Astrology (Tử Vi Ứng Dụng)\Applied Astrology (Tử Vi)\Applied Astrology (Tử Vi)"

Write-Host "Syncing files from $srcDir to $dstDir..."

# Ensure destination directories exist
$dirsToCreate = @(
    "assets",
    "output\0.0.1",
    "screenshots",
    "android",
    "windows",
    "docs"
)

foreach ($d in $dirsToCreate) {
    $full = Join-Path $dstDir $d
    if (-not (Test-Path $full)) {
        New-Item -ItemType Directory -Path $full -Force | Out-Null
    }
}

# Copy main code & docs
Copy-Item (Join-Path $srcDir "index.html") $dstDir -Force
Copy-Item (Join-Path $srcDir "tuvi_engine.js") $dstDir -Force
Copy-Item (Join-Path $srcDir "i18n.js") $dstDir -Force
Copy-Item (Join-Path $srcDir "TECHNICAL_UPDATE_NOTES.md") $dstDir -Force
Copy-Item (Join-Path $srcDir "AppliedAstrology.exe") $dstDir -Force
if (Test-Path (Join-Path $srcDir "buudinh_tuvi_database.json")) {
    Copy-Item (Join-Path $srcDir "buudinh_tuvi_database.json") (Join-Path $dstDir "assets") -Force
}

# Copy assets
Copy-Item (Join-Path $srcDir "assets\*") (Join-Path $dstDir "assets") -Recurse -Force

# Copy output packages
Copy-Item (Join-Path $srcDir "output\0.0.1\*") (Join-Path $dstDir "output\0.0.1") -Recurse -Force

# Copy screenshots
Copy-Item (Join-Path $srcDir "screenshots\*") (Join-Path $dstDir "screenshots") -Recurse -Force

# Copy build scripts & configs
$scriptsToCopy = @(
    "build_apk_split.ps1",
    "make_tuvi_installer.ps1",
    "make_tuvi_appxbundle.ps1",
    "AppxManifest.xml",
    "build_windows.cs"
)
foreach ($s in $scriptsToCopy) {
    $srcPath = Join-Path $srcDir $s
    if (Test-Path $srcPath) {
        Copy-Item $srcPath $dstDir -Force
    }
}

Write-Host "File sync complete!"

# Check git status
Set-Location $dstDir
Write-Host "Git Status:"
git status


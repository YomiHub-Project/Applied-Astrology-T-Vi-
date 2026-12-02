Add-Type -AssemblyName System.Drawing
Add-Type -AssemblyName System.Windows.Forms

$rootDir = "D:\A.I Project\A.I Project - Tử Vi Ứng Dụng"
$screenshotsDir = Join-Path $rootDir "screenshots"
$logoPath = Join-Path $rootDir "assets\logo_48.png"

function Draw-WindowFrame($contentImgPath, $destPath, $title) {
    $w = 1280
    $h = 850
    $titleH = 36
    
    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit

    # 1. Title bar background
    $titleBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.Point(0, 0)),
        (New-Object System.Drawing.Point($w, 0)),
        [System.Drawing.Color]::FromArgb(255, 22, 10, 42),
        [System.Drawing.Color]::FromArgb(255, 34, 16, 64)
    )
    $g.FillRectangle($titleBrush, 0, 0, $w, $titleH)
    $titleBrush.Dispose()

    # Title bar bottom border
    $titleBorderPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 75, 42, 128), 1)
    $g.DrawLine($titleBorderPen, 0, $titleH - 1, $w, $titleH - 1)
    $titleBorderPen.Dispose()

    # 2. App Icon in Title Bar
    if (Test-Path $logoPath) {
        $iconImg = [System.Drawing.Image]::FromFile($logoPath)
        $g.DrawImage($iconImg, 12, 7, 22, 22)
        $iconImg.Dispose()
    }

    # 3. Title Text
    $font = New-Object System.Drawing.Font("Segoe UI", 9.5, [System.Drawing.FontStyle]::Bold)
    $textBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 241, 245, 249))
    $g.DrawString($title, $font, $textBrush, 40, 9)
    $font.Dispose()
    $textBrush.Dispose()

    # 4. Window Control Buttons (Minimize, Maximize, Close)
    $btnPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 160, 174, 192), 1.5)
    
    # Minimize: line at 1165, 18 (width 10)
    $g.DrawLine($btnPen, 1165, 18, 1175, 18)

    # Maximize: square at 1205, 13 (size 10x10)
    $g.DrawRectangle($btnPen, 1205, 13, 10, 10)

    # Close: X at 1245, 13
    $g.DrawLine($btnPen, 1245, 13, 1255, 23)
    $g.DrawLine($btnPen, 1255, 13, 1245, 23)
    $btnPen.Dispose()

    # 5. Client Area Image
    if (Test-Path $contentImgPath) {
        $contentImg = [System.Drawing.Image]::FromFile($contentImgPath)
        $g.DrawImage($contentImg, 0, $titleH, $w, ($h - $titleH))
        $contentImg.Dispose()
    }

    # 6. Outer Border
    $outerPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 88, 48, 150), 1)
    $g.DrawRectangle($outerPen, 0, 0, $w - 1, $h - 1)
    $outerPen.Dispose()

    $g.Dispose()
    $bmp.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    Write-Host "[OK] Saved Window Frame: $destPath ($((Get-Item $destPath).Length) bytes)"
}

function Draw-Desktop($windowImgPath, $destPath) {
    $dw = 1920
    $dh = 1080
    $tbH = 48

    $bmp = New-Object System.Drawing.Bitmap $dw, $dh
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit

    # 1. Desktop Wallpaper: Mystical Cosmic Astral Gradient
    $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.Point(0, 0)),
        (New-Object System.Drawing.Point($dw, $dh)),
        [System.Drawing.Color]::FromArgb(255, 12, 6, 26),
        [System.Drawing.Color]::FromArgb(255, 30, 12, 60)
    )
    $g.FillRectangle($bgBrush, 0, 0, $dw, $dh)
    $bgBrush.Dispose()

    # Add cosmic light aura in top-center
    $auraBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(35, 147, 51, 234))
    $g.FillEllipse($auraBrush, 460, -200, 1000, 700)
    $auraBrush.Dispose()

    # Add secondary gold aura bottom-right
    $goldAura = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(25, 245, 158, 11))
    $g.FillEllipse($goldAura, 1200, 400, 800, 600)
    $goldAura.Dispose()

    # Draw subtle star particles
    $starBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(180, 255, 255, 255))
    $rnd = New-Object System.Random(42)
    for ($i = 0; $i -lt 80; $i++) {
        $sx = $rnd.Next(20, $dw - 20)
        $sy = $rnd.Next(20, $dh - 80)
        $sz = $rnd.Next(1, 3)
        $g.FillEllipse($starBrush, $sx, $sy, $sz, $sz)
    }
    $starBrush.Dispose()

    # 2. Window Drop Shadow
    $winX = 320
    $winY = 85
    $winW = 1280
    $winH = 850

    for ($s = 10; $s -ge 1; $s--) {
        $alpha = [int](18 - $s)
        $shadowBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb($alpha, 0, 0, 0))
        $g.FillRectangle($shadowBrush, ($winX - $s), ($winY - $s + 4), ($winW + $s * 2), ($winH + $s * 2))
        $shadowBrush.Dispose()
    }

    # 3. Draw the Window
    if (Test-Path $windowImgPath) {
        $winImg = [System.Drawing.Image]::FromFile($windowImgPath)
        $g.DrawImage($winImg, $winX, $winY, $winW, $winH)
        $winImg.Dispose()
    }

    # 4. Windows 11 Taskbar
    $tbY = $dh - $tbH
    $tbBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(240, 16, 8, 36))
    $g.FillRectangle($tbBrush, 0, $tbY, $dw, $tbH)
    $tbBrush.Dispose()

    $tbBorderPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(50, 255, 255, 255), 1)
    $g.DrawLine($tbBorderPen, 0, $tbY, $dw, $tbY)
    $tbBorderPen.Dispose()

    # Centered Taskbar Icons (Win11 style)
    $startCenterX = 890
    $iconY = $tbY + 12

    # Windows 11 Start Icon (4 blue tiles)
    $tileBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 0, 164, 239))
    $g.FillRectangle($tileBrush, $startCenterX, $iconY, 9, 9)
    $g.FillRectangle($tileBrush, ($startCenterX + 11), $iconY, 9, 9)
    $g.FillRectangle($tileBrush, $startCenterX, ($iconY + 11), 9, 9)
    $g.FillRectangle($tileBrush, ($startCenterX + 11), ($iconY + 11), 9, 9)
    $tileBrush.Dispose()

    # Search Icon (Magnifying Glass)
    $searchPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 203, 213, 225), 1.6)
    $g.DrawEllipse($searchPen, ($startCenterX + 38), ($iconY + 2), 12, 12)
    $g.DrawLine($searchPen, ($startCenterX + 48), ($iconY + 12), ($startCenterX + 53), ($iconY + 17))
    $searchPen.Dispose()

    # Task View Icon (Two overlapping squares)
    $tvPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 203, 213, 225), 1.5)
    $g.DrawRectangle($tvPen, ($startCenterX + 70), ($iconY + 2), 11, 11)
    $g.DrawRectangle($tvPen, ($startCenterX + 74), ($iconY + 6), 11, 11)
    $tvPen.Dispose()

    # Applied Astrology Active App Icon
    if (Test-Path $logoPath) {
        $appLogo = [System.Drawing.Image]::FromFile($logoPath)
        $g.DrawImage($appLogo, ($startCenterX + 104), ($iconY - 1), 24, 24)
        $appLogo.Dispose()

        # Active indicator bar under app icon
        $activeBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 245, 158, 11))
        $g.FillRectangle($activeBrush, ($startCenterX + 110), ($tbY + $tbH - 3), 12, 3)
        $activeBrush.Dispose()
    }

    # File Explorer Icon (Folder)
    $folderBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 245, 197, 24))
    $g.FillRectangle($folderBrush, ($startCenterX + 144), ($iconY + 4), 18, 14)
    $folderBrush.Dispose()

    # Edge Icon
    $edgeBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 0, 120, 215))
    $g.FillEllipse($edgeBrush, ($startCenterX + 178), ($iconY + 2), 18, 18)
    $edgeBrush.Dispose()

    # System Tray (Right Side)
    $trayFont = New-Object System.Drawing.Font("Segoe UI", 8.5)
    $trayBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 226, 232, 240))
    
    # Sound / Wifi status text
    $g.DrawString("ENG", $trayFont, $trayBrush, 1750, ($tbY + 14))
    $g.DrawString("VIE", $trayFont, $trayBrush, 1785, ($tbY + 14))

    # Time & Date stacked
    $timeFont = New-Object System.Drawing.Font("Segoe UI", 8.0)
    $g.DrawString("10:30 PM", $timeFont, $trayBrush, 1835, ($tbY + 8))
    $g.DrawString("01/11/2026", $timeFont, $trayBrush, 1835, ($tbY + 24))
    
    $trayFont.Dispose()
    $timeFont.Dispose()
    $trayBrush.Dispose()

    $g.Dispose()
    $bmp.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    Write-Host "[OK] Saved Windows Desktop: $destPath ($((Get-Item $destPath).Length) bytes)"
}

Write-Host "=== Rendering Windows Window Screenshots ==="
Draw-WindowFrame "$screenshotsDir\raw_chart.png" "$screenshotsDir\test_windows_window.png" "Applied Astrology - Tử Vi Ứng Dụng v0.0.1"
Draw-WindowFrame "$screenshotsDir\raw_settings.png" "$screenshotsDir\test_windows_settings.png" "Applied Astrology - Cài Đặt Hệ Thống v0.0.1"

Write-Host "=== Rendering Windows Desktop Screenshot ==="
Draw-Desktop "$screenshotsDir\test_windows_window.png" "$screenshotsDir\test_windows_desktop.png"

Write-Host "=== All Windows Screenshots Generated Successfully! ==="

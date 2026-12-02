Add-Type -AssemblyName System.Drawing

function Render-TuViLogo {
    param(
        [string]$outputPath,
        [int]$size = 1024
    )

    $bmp = New-Object System.Drawing.Bitmap $size, $size
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

    $cx = $size / 2.0
    $cy = $size / 2.0
    $scale = $size / 1024.0

    # 1. Background Circle
    $bgRect = New-Object System.Drawing.RectangleF 0, 0, $size, $size
    $pathBg = New-Object System.Drawing.Drawing2D.GraphicsPath
    $pathBg.AddEllipse($bgRect)
    
    $pbr = New-Object System.Drawing.Drawing2D.PathGradientBrush $pathBg
    $pbr.CenterColor = [System.Drawing.Color]::FromArgb(255, 45, 18, 77)
    $pbr.SurroundColors = @([System.Drawing.Color]::FromArgb(255, 8, 3, 18))
    $g.FillEllipse($pbr, $bgRect)
    $pbr.Dispose()
    $pathBg.Dispose()

    # 2. Outer Astrological Zodiac Rings
    $goldColor = [System.Drawing.Color]::FromArgb(255, 245, 158, 11)
    $goldLight = [System.Drawing.Color]::FromArgb(255, 253, 230, 138)
    $goldDark = [System.Drawing.Color]::FromArgb(255, 180, 83, 9)
    $cyanColor = [System.Drawing.Color]::FromArgb(255, 56, 189, 248)

    $penOuter = New-Object System.Drawing.Pen $goldColor, (4.0 * $scale)
    $rOuter = 460.0 * $scale
    $g.DrawEllipse($penOuter, ($cx - $rOuter), ($cy - $rOuter), ($rOuter * 2), ($rOuter * 2))

    $penDash = New-Object System.Drawing.Pen $goldDark, (2.0 * $scale)
    $penDash.DashStyle = [System.Drawing.Drawing2D.DashStyle]::Dash
    $rDash = 440.0 * $scale
    $g.DrawEllipse($penDash, ($cx - $rDash), ($cy - $rDash), ($rDash * 2), ($rDash * 2))

    $penMid = New-Object System.Drawing.Pen $goldColor, (3.0 * $scale)
    $rMid = 380.0 * $scale
    $g.DrawEllipse($penMid, ($cx - $rMid), ($cy - $rMid), ($rMid * 2), ($rMid * 2))

    # 3. 12 Ray Lines and Outer Star Nodes (12 Cung Địa Bàn)
    $penRay = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(120, 245, 158, 11)), (1.5 * $scale)
    $brushNode = New-Object System.Drawing.SolidBrush $goldLight
    for ($i = 0; $i -lt 12; $i++) {
        $angle = $i * 30.0 * [Math]::PI / 180.0
        $cos = [Math]::Cos($angle)
        $sin = [Math]::Sin($angle)

        $x1 = $cx + ($rMid * $cos)
        $y1 = $cy + ($rMid * $sin)
        $x2 = $cx + ($rOuter * $cos)
        $y2 = $cy + ($rOuter * $sin)
        $g.DrawLine($penRay, $x1, $y1, $x2, $y2)

        # Star node
        $nx = $cx + (410.0 * $scale * $cos)
        $ny = $cy + (410.0 * $scale * $sin)
        $nr = 7.0 * $scale
        $g.FillEllipse($brushNode, ($nx - $nr), ($ny - $nr), ($nr * 2), ($nr * 2))
    }

    # 4. Sacred Geometry: Double Squares (Octagram)
    $penOcta = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(140, 217, 119, 6)), (2.0 * $scale)
    $sqSize = 440.0 * $scale
    $sqHalf = $sqSize / 2.0
    
    # Square 1
    $g.DrawRectangle($penOcta, ($cx - $sqHalf), ($cy - $sqHalf), $sqSize, $sqSize)

    # Square 2 (rotated 45 deg)
    $state = $g.Save()
    $g.TranslateTransform($cx, $cy)
    $g.RotateTransform(45.0)
    $g.DrawRectangle($penOcta, (-$sqHalf), (-$sqHalf), $sqSize, $sqSize)
    $g.Restore($state)

    # 5. Inner Mystic Disk
    $rInner = 210.0 * $scale
    $brushInner = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 20, 7, 40))
    $penInner = New-Object System.Drawing.Pen $goldLight, (4.0 * $scale)
    $g.FillEllipse($brushInner, ($cx - $rInner), ($cy - $rInner), ($rInner * 2), ($rInner * 2))
    $g.DrawEllipse($penInner, ($cx - $rInner), ($cy - $rInner), ($rInner * 2), ($rInner * 2))

    # 6. Central Yin-Yang (Thái Cực)
    $rTaiji = 130.0 * $scale
    
    # Yang half (Gold)
    $taijiBrushYang = New-Object System.Drawing.SolidBrush $goldColor
    $g.FillPie($taijiBrushYang, ($cx - $rTaiji), ($cy - $rTaiji), ($rTaiji * 2), ($rTaiji * 2), 90, 180)

    # Yin half (Deep Violet)
    $taijiBrushYin = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 24, 10, 46))
    $g.FillPie($taijiBrushYin, ($cx - $rTaiji), ($cy - $rTaiji), ($rTaiji * 2), ($rTaiji * 2), -90, 180)

    # Small curves
    $rSmall = $rTaiji / 2.0
    $g.FillEllipse($taijiBrushYang, ($cx - $rSmall), ($cy - $rTaiji), ($rSmall * 2), ($rSmall * 2))
    $g.FillEllipse($taijiBrushYin, ($cx - $rSmall), $cy, ($rSmall * 2), ($rSmall * 2))

    # Dots
    $rDot = 18.0 * $scale
    $g.FillEllipse($taijiBrushYin, ($cx - $rDot), ($cy - ($rTaiji / 2.0) - $rDot), ($rDot * 2), ($rDot * 2))
    $g.FillEllipse($taijiBrushYang, ($cx - $rDot), ($cy + ($rTaiji / 2.0) - $rDot), ($rDot * 2), ($rDot * 2))

    # 7. Central 8-Pointed Polaris Emperor Star (Tử Vi Tinh)
    $starBrushGold = New-Object System.Drawing.SolidBrush $goldLight
    $starBrushCyan = New-Object System.Drawing.SolidBrush $cyanColor

    # Draw 4 main cardinal points
    $starLen = 175.0 * $scale
    $starWidth = 16.0 * $scale
    $ptsCard = @(
        (New-Object System.Drawing.PointF $cx, ($cy - $starLen)),
        (New-Object System.Drawing.PointF ($cx + $starWidth), ($cy - 25 * $scale)),
        (New-Object System.Drawing.PointF $cx, ($cy - 10 * $scale)),
        (New-Object System.Drawing.PointF ($cx - $starWidth), ($cy - 25 * $scale))
    )
    $g.FillPolygon($starBrushGold, $ptsCard)

    $ptsSouth = @(
        (New-Object System.Drawing.PointF $cx, ($cy + $starLen)),
        (New-Object System.Drawing.PointF ($cx + $starWidth), ($cy + 25 * $scale)),
        (New-Object System.Drawing.PointF $cx, ($cy + 10 * $scale)),
        (New-Object System.Drawing.PointF ($cx - $starWidth), ($cy + 25 * $scale))
    )
    $g.FillPolygon($starBrushGold, $ptsSouth)

    $ptsEast = @(
        (New-Object System.Drawing.PointF ($cx + $starLen), $cy),
        (New-Object System.Drawing.PointF ($cx + 25 * $scale), ($cy + $starWidth)),
        (New-Object System.Drawing.PointF ($cx + 10 * $scale), $cy),
        (New-Object System.Drawing.PointF ($cx + 25 * $scale), ($cy - $starWidth))
    )
    $g.FillPolygon($starBrushGold, $ptsEast)

    $ptsWest = @(
        (New-Object System.Drawing.PointF ($cx - $starLen), $cy),
        (New-Object System.Drawing.PointF ($cx - 25 * $scale), ($cy + $starWidth)),
        (New-Object System.Drawing.PointF ($cx - 10 * $scale), $cy),
        (New-Object System.Drawing.PointF ($cx - 25 * $scale), ($cy - $starWidth))
    )
    $g.FillPolygon($starBrushGold, $ptsWest)

    # 4 Diagonal rays
    $diagLen = 120.0 * $scale
    $diagW = 12.0 * $scale
    $dState = $g.Save()
    $g.TranslateTransform($cx, $cy)
    for ($d = 45; $d -lt 360; $d += 90) {
        $g.RotateTransform(90.0)
        $ptsDiag = @(
            (New-Object System.Drawing.PointF 0, (-$diagLen)),
            (New-Object System.Drawing.PointF $diagW, (-20 * $scale)),
            (New-Object System.Drawing.PointF 0, 0),
            (New-Object System.Drawing.PointF (-$diagW), (-20 * $scale))
        )
        $g.FillPolygon($starBrushCyan, $ptsDiag)
    }
    $g.Restore($dState)

    # Sparkling diamond core
    $diamondBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::White)
    $diaR = 15.0 * $scale
    $ptsDia = @(
        (New-Object System.Drawing.PointF $cx, ($cy - $diaR)),
        (New-Object System.Drawing.PointF ($cx + $diaR), $cy),
        (New-Object System.Drawing.PointF $cx, ($cy + $diaR)),
        (New-Object System.Drawing.PointF ($cx - $diaR), $cy)
    )
    $g.FillPolygon($diamondBrush, $ptsDia)

    # Clean up
    $g.Flush()
    $g.Dispose()

    $bmp.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    Write-Output "Generated logo: $outputPath ($size x $size)"
}

$destDir = "$PSScriptRoot\assets"
if (-not (Test-Path $destDir)) { New-Item -ItemType Directory -Force $destDir | Out-Null }

Render-TuViLogo "$destDir\logo_1024.png" 1024
Render-TuViLogo "$destDir\logo_512.png" 512
Render-TuViLogo "$destDir\logo_192.png" 192
Render-TuViLogo "$destDir\logo_128.png" 128
Render-TuViLogo "$destDir\logo_48.png" 48

# Create Windows .ico file from logo_128.png
$bmp128 = [System.Drawing.Bitmap]::FromFile("$destDir\logo_128.png")
$iconHandle = $bmp128.GetHicon()
$icon = [System.Drawing.Icon]::FromHandle($iconHandle)
$fs = New-Object System.IO.FileStream "$destDir\app_icon.ico", ([System.IO.FileMode]::Create)
$icon.Save($fs)
$fs.Close()
$bmp128.Dispose()
Write-Output "Generated Windows ICO: $destDir\app_icon.ico"

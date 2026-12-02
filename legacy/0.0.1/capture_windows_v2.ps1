Add-Type -AssemblyName System.Drawing
Add-Type -AssemblyName System.Windows.Forms

$portableExe = "d:\A.I Project\A.I Project - Tử Vi Ứng Dụng\build\windows-portable\AppliedAstrology.exe"
$outDir = "d:\A.I Project\A.I Project - Tử Vi Ứng Dụng\screenshots"

Write-Host "Launching Windows App..."
$proc = Start-Process -FilePath $portableExe -WorkingDirectory (Split-Path $portableExe) -PassThru
Start-Sleep -Seconds 3

# Bring to foreground & capture
[void] [System.Reflection.Assembly]::LoadWithPartialName("System.Drawing")

$bounds = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
$bmp = New-Object System.Drawing.Bitmap $bounds.Width, $bounds.Height
$graphics = [System.Drawing.Graphics]::FromImage($bmp)
$graphics.CopyFromScreen($bounds.Location, [System.Drawing.Point]::Empty, $bounds.Size)

$destDesk = Join-Path $outDir "test_windows_desktop.png"
$bmp.Save($destDesk, [System.Drawing.Imaging.ImageFormat]::Png)
Write-Host "Saved desktop screenshot: $destDesk"

$graphics.Dispose()
$bmp.Dispose()

# Stop process
if ($proc -and -not $proc.HasExited) {
    Stop-Process -Id $proc.Id -Force
}
Write-Host "Windows capture done."


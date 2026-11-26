#!/usr/bin/env python3
"""
Yomi-Applied Astrology v0.0.7 – sinh toàn bộ biểu tượng từ logo Yomi.

Nguồn: assets/yomi_logo_source.png (500x500, tải từ
https://github.com/YomiHub-Project/Yomi-Logo/blob/main/Yomi-Applied%20Astrology.png).
Ảnh lớn (512/1024) và logo.svg dùng bản vẽ vector cùng hình học với logo trong app
(MainActivity.Logo / Icons.Logo), để không bị mờ khi phóng to.

Đầu ra (ghi đè):
  assets/logo_48|128|192|512|1024.png, assets/logo.svg, assets/app_icon.ico (16..256)
  src/android/res/mipmap-*/ic_launcher.png
  src/windows/appx_assets/{Square44x44Logo,StoreLogo,Square150x150Logo,Wide310x150Logo,SplashScreen}.png

Cách chạy (từ thư mục gốc dự án):  python3 tools/make_icons_v7.py
"""
import io, os, struct, sys
from PIL import Image, ImageDraw

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SRC = os.path.join(ROOT, 'assets', 'yomi_logo_source.png')

# ---- hình học logo (đơn vị 0..100), dùng chung với Java/C# ----
GRAD = [(0x1A, 0x9B, 0xB0), (0x1F, 0x7B, 0xD6), (0x50, 0x38, 0xCC)]  # xanh ngọc -> xanh dương -> tím
DISK_R, RING_R, RING_W, YY_OUT, YY_IN, DOT_OFF, DOT_R, CORNER = 41.5, 39.0, 1.2, 27.4, 25.1, 12.4, 4.0, 15.0


def vector_logo(px):
    S = max(4, 2048 // px)
    N = px * S
    s = lambda v: v * N / 100.0
    circ = lambda cx, cy, r: [s(cx - r), s(cy - r), s(cx + r), s(cy + r)]
    # nền gradient chéo (15,85) -> (85,15): t = ((x-15) + (85-y)) / 140, tính theo hàng/cột rồi ghép (không cần numpy)
    lut = []
    for t in range(256):
        k = t / 255.0
        a, b, u = (GRAD[0], GRAD[1], k / .5) if k < .5 else (GRAD[1], GRAD[2], (k - .5) / .5)
        lut.append(tuple(int(a[i] + (b[i] - a[i]) * u) for i in range(3)))
    gx = Image.new('L', (N, 1)); gx.putdata([int(max(0, min(255, (x * 100.0 / N - 15) / 140 * 255))) for x in range(N)])
    gy = Image.new('L', (1, N)); gy.putdata([int(max(0, min(255, (85 - y * 100.0 / N) / 140 * 255))) for y in range(N)])
    from PIL import ImageChops
    g = ImageChops.add(gx.resize((N, N)), gy.resize((N, N)))
    G = g.point(lambda v: v).convert('L')
    G = Image.merge('RGB', [G.point([lut[v][i] for v in range(256)]) for i in range(3)])
    img = Image.new('RGBA', (N, N), (0, 0, 0, 0)); d = ImageDraw.Draw(img)
    d.rounded_rectangle([s(.3), s(.3), s(99.7), s(99.7)], radius=s(CORNER), fill=(255, 255, 255, 255), outline=(0xD9, 0xD9, 0xDE, 255), width=max(1, int(s(.6))))
    m = Image.new('L', (N, N), 0); ImageDraw.Draw(m).ellipse(circ(50, 50, DISK_R), fill=255); img.paste(G, (0, 0), m)
    d = ImageDraw.Draw(img); d.ellipse(circ(50, 50, RING_R), outline=(255, 255, 255, 255), width=max(1, int(s(RING_W))))
    d.ellipse(circ(50, 50, YY_OUT), fill=(255, 255, 255, 255))
    r = YY_IN / 2
    m = Image.new('L', (N, N), 0); md = ImageDraw.Draw(m)
    md.pieslice(circ(50, 50, YY_IN), 90, 270, fill=255)
    md.ellipse(circ(50, 50 + r, r), fill=255); md.ellipse(circ(50, 50 - r, r), fill=0)
    md.ellipse(circ(50, 50 - DOT_OFF, DOT_R), fill=255); md.ellipse(circ(50, 50 + DOT_OFF, DOT_R), fill=0)
    img.paste(G, (0, 0), m)
    return img.resize((px, px), Image.LANCZOS)


def raster_logo(px, pad=0.0):
    """Logo gốc (cắt sát ô vuông bo góc), thêm lề trong suốt `pad` (tỉ lệ cạnh)."""
    im = Image.open(SRC).convert('RGBA')
    im = im.crop(im.split()[3].getbbox())
    inner = max(1, int(round(px * (1 - 2 * pad))))
    out = Image.new('RGBA', (px, px), (0, 0, 0, 0))
    out.paste(im.resize((inner, inner), Image.LANCZOS), ((px - inner) // 2, (px - inner) // 2))
    return out


def logo(px, pad=0.0):
    if px <= 400:
        return raster_logo(px, pad)
    inner = int(round(px * (1 - 2 * pad)))
    out = Image.new('RGBA', (px, px), (0, 0, 0, 0)); out.paste(vector_logo(inner), ((px - inner) // 2,) * 2)
    return out


def png_bytes(im):
    b = io.BytesIO(); im.save(b, 'PNG', optimize=True); return b.getvalue()


def bmp_icon_entry(im):
    """DIB 32bpp (BITMAPINFOHEADER, cao x2, từ dưới lên) + mặt nạ AND – Windows 7 đọc tốt ở cỡ nhỏ."""
    w, h = im.size
    hdr = struct.pack('<IiiHHIIiiII', 40, w, h * 2, 1, 32, 0, 0, 0, 0, 0, 0)
    px = im.convert('RGBA').tobytes('raw', 'BGRA')
    rows = [px[y * w * 4:(y + 1) * w * 4] for y in range(h)][::-1]
    stride = ((w + 31) // 32) * 4
    mask = b''.join(b'\x00' * stride for _ in range(h))
    return hdr + b''.join(rows) + mask


def write_ico(path, sizes):
    entries = []
    for sz in sizes:
        # ≤32 px: BMP từ logo gốc (Windows 7 vẽ khay/tiêu đề bằng cỡ nhỏ); ≥40 px: PNG từ bản vector (gradient sạch → nén gọn hơn ~45%)
        data = bmp_icon_entry(logo(sz)) if sz <= 32 else png_bytes(vector_logo(sz))
        entries.append((sz, data))
    off = 6 + 16 * len(entries)
    out = struct.pack('<HHH', 0, 1, len(entries))
    blob = b''
    for sz, data in entries:
        out += struct.pack('<BBBBHHII', sz % 256, sz % 256, 0, 0, 1, 32, len(data), off + len(blob))
        blob += data
    with open(path, 'wb') as f: f.write(out + blob)


def tile(w, h, bg, logo_frac):
    im = Image.new('RGBA', (w, h), bg)
    px = int(min(w, h) * logo_frac)
    l = logo(px); im.paste(l, ((w - px) // 2, (h - px) // 2), l)
    return im


SVG = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="1024" height="1024">
  <!-- Yomi-Applied Astrology – logo vector (cùng hình học với MainActivity.Logo / Icons.Logo) -->
  <defs>
    <linearGradient id="g" gradientUnits="userSpaceOnUse" x1="15" y1="85" x2="85" y2="15">
      <stop offset="0" stop-color="#1A9BB0"/><stop offset=".5" stop-color="#1F7BD6"/><stop offset="1" stop-color="#5038CC"/>
    </linearGradient>
  </defs>
  <rect x=".3" y=".3" width="99.4" height="99.4" rx="15" fill="#fff" stroke="#D9D9DE" stroke-width=".6"/>
  <circle cx="50" cy="50" r="{DISK_R}" fill="url(#g)"/>
  <circle cx="50" cy="50" r="{RING_C}" fill="none" stroke="#fff" stroke-width="{RING_W}"/>
  <circle cx="50" cy="50" r="{YY_OUT}" fill="#fff"/>
  <path fill="url(#g)" d="M50 {T} A{YY_IN} {YY_IN} 0 0 0 50 {B} A{R} {R} 0 0 0 50 50 A{R} {R} 0 0 1 50 {T} Z"/>
  <circle cx="50" cy="{D1}" r="{DOT_R}" fill="url(#g)"/>
  <circle cx="50" cy="{D2}" r="{DOT_R}" fill="#fff"/>
</svg>
'''


def main():
    if not os.path.exists(SRC):
        sys.exit('missing ' + SRC)
    A = os.path.join(ROOT, 'assets')
    for sz in (48, 128, 192, 512, 1024):
        logo(sz).save(os.path.join(A, 'logo_%d.png' % sz), optimize=True)
    with open(os.path.join(A, 'logo.svg'), 'w', encoding='utf-8') as f:
        f.write(SVG.format(DISK_R=DISK_R, RING_C=RING_R - RING_W / 2, RING_W=RING_W, YY_OUT=YY_OUT, YY_IN=YY_IN, R=YY_IN / 2,
                           T=round(50 - YY_IN, 2), B=round(50 + YY_IN, 2), D1=round(50 - DOT_OFF, 2), D2=round(50 + DOT_OFF, 2), DOT_R=DOT_R))
    write_ico(os.path.join(A, 'app_icon.ico'), [16, 20, 24, 32, 40, 48, 64, 256])   # 128 px: Windows tự thu từ 256
    for dens, sz in (('mdpi', 48), ('hdpi', 72), ('xhdpi', 96), ('xxhdpi', 144), ('xxxhdpi', 192)):
        d = os.path.join(ROOT, 'src', 'android', 'res', 'mipmap-' + dens); os.makedirs(d, exist_ok=True)
        logo(sz, pad=0.04).save(os.path.join(d, 'ic_launcher.png'), optimize=True)
    X = os.path.join(ROOT, 'src', 'windows', 'appx_assets')
    bg = (14, 20, 40, 255)
    logo(44, pad=0.02).save(os.path.join(X, 'Square44x44Logo.png'), optimize=True)
    logo(50, pad=0.02).save(os.path.join(X, 'StoreLogo.png'), optimize=True)
    logo(150, pad=0.12).save(os.path.join(X, 'Square150x150Logo.png'), optimize=True)
    tile(310, 150, bg, 0.72).save(os.path.join(X, 'Wide310x150Logo.png'), optimize=True)
    tile(620, 300, bg, 0.62).save(os.path.join(X, 'SplashScreen.png'), optimize=True)
    print('icons OK')


if __name__ == '__main__':
    main()

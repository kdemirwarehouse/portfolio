#!/usr/bin/env python3
"""Hero görsellerini kaynak fotoğraftan üretir (masaüstü 16:9 + mobil 4:5).

Bağımlılıklar (package.json'a EKLENMEZ, elle kurun):
    pip install pillow numpy
Opsiyonel büyütme (kaynak kısa kenarı < 1440 ise):
    1. Real-ESRGAN ncnn-vulkan binary'si + models/realesrgan-x4plus.{param,bin}
       -> varsayılan konum: tools/realesrgan/ (git'e eklenmez), ya da --realesrgan / REALESRGAN_BIN
    2. Python "realesrgan" paketi (torch gerekir)
    3. Hiçbiri yoksa Pillow LANCZOS + hafif unsharp mask (açıkça uyarı basar)

Kullanım:
    python scripts/make-hero.py
    python scripts/make-hero.py --input assets-src/me-original.jpg \
        --out-desktop public/me-hero.jpg --out-mobile public/me-hero-mobile.jpg
"""
import argparse
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
MIN_SHORT_SIDE = 1440
QUALITY = 82
MAX_BYTES = 500 * 1024


def night_color(css_path: Path) -> tuple[int, int, int]:
    m = re.search(r"--color-night:\s*#([0-9a-fA-F]{6})", css_path.read_text(encoding="utf-8"))
    if not m:
        sys.exit(f"--color-night bulunamadı: {css_path}")
    h = m.group(1)
    return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4))


def find_ncnn(explicit: str | None) -> Path | None:
    cands = [explicit, os.environ.get("REALESRGAN_BIN"), str(ROOT / "tools/realesrgan/realesrgan-ncnn-vulkan.exe"),
             str(ROOT / "tools/realesrgan/realesrgan-ncnn-vulkan"), shutil.which("realesrgan-ncnn-vulkan")]
    for c in cands:
        if c and Path(c).is_file():
            return Path(c)
    return None


def upscale(img: Image.Image, src: Path, ncnn_arg: str | None) -> tuple[Image.Image, str]:
    if min(img.size) >= MIN_SHORT_SIDE:
        return img, "büyütme yok (kaynak yeterince büyük)"
    binary = find_ncnn(ncnn_arg)
    if binary:
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "up.png"
            cmd = [str(binary), "-i", str(src), "-o", str(out), "-n", "realesrgan-x4plus", "-s", "4"]
            r = subprocess.run(cmd, cwd=binary.parent, capture_output=True, text=True)
            if r.returncode == 0 and out.is_file():
                return Image.open(out).convert("RGB"), "Real-ESRGAN x4plus (ncnn-vulkan)"
            print("Real-ESRGAN binary çalışmadı:", r.stderr[-300:], file=sys.stderr)
    try:  # Python paketi
        import torch
        from basicsr.archs.rrdbnet_arch import RRDBNet
        from realesrgan import RealESRGANer

        model = RRDBNet(num_in_ch=3, num_out_ch=3, num_feat=64, num_block=23, num_grow_ch=32, scale=4)
        path = os.environ.get("REALESRGAN_PTH", "RealESRGAN_x4plus.pth")
        up = RealESRGANer(scale=4, model_path=path, model=model, half=torch.cuda.is_available())
        out, _ = up.enhance(np.array(img)[:, :, ::-1], outscale=4)
        return Image.fromarray(out[:, :, ::-1]), "Real-ESRGAN x4plus (python)"
    except Exception as e:  # noqa: BLE001
        print(f"Python realesrgan kullanılamadı: {e}", file=sys.stderr)
    w, h = img.size
    big = img.resize((w * 4, h * 4), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=2, percent=60, threshold=2))
    return big, "UYARI: Real-ESRGAN yok, Pillow LANCZOS + unsharp mask kullanıldı"


def make_desktop(img: Image.Image, night, W=2560, H=1440, seam=300) -> Image.Image:
    pw = round(img.width * H / img.height)
    photo = img.resize((pw, H), Image.LANCZOS)
    x0 = W - pw  # sağa hizalı
    # Sol kenarı yatayda uzat + güçlü bulanıklaştır
    strip = photo.crop((0, 0, 6, H)).resize((W, H), Image.BILINEAR)  # tüm tuvale yay: fotoğraf bununla harmanlanır
    ext = strip.filter(ImageFilter.GaussianBlur(40))
    canvas = Image.new("RGB", (W, H))
    canvas.paste(ext, (0, 0))
    # Fotoğrafı ~300px'lik yumuşak maskeyle bindir (dikiş yok)
    ramp = np.clip(np.arange(pw) / seam, 0, 1) ** 1.5
    mask = Image.fromarray((np.tile(ramp, (H, 1)) * 255).astype(np.uint8))
    canvas.paste(photo, (x0, 0), mask)
    # Soldan sağa gece rengine doğru gradyan (yazı alanı koyu kalsın)
    xs = np.arange(W) / W
    alpha = (1.0 - np.clip((xs - 0.30) / 0.28, 0, 1)) * 0.94
    arr = np.asarray(canvas, dtype=np.float32)
    nc = np.array(night, dtype=np.float32)
    a = alpha[None, :, None]
    # Sol yarıda ek koyulaştırma: gece rengiyle karıştır
    arr = arr * (1 - a) + nc * a
    return Image.fromarray(arr.clip(0, 255).astype(np.uint8))


def make_mobile(img: Image.Image, night, W=1080, H=1350, crop_left=0.20) -> Image.Image:
    w, h = img.size
    target_w = round(h * 4 / 5)  # tam yükseklik, 4:5
    x0 = round(w * crop_left)
    if x0 + target_w > w:
        x0 = max(0, w - target_w)
    crop = img.crop((x0, 0, x0 + target_w, h))
    if crop.width < target_w:  # gerekirse koyu dolgu
        pad = Image.new("RGB", (target_w, h), night)
        pad.paste(crop, (0, 0))
        crop = pad
    return crop.resize((W, H), Image.LANCZOS)


def save(img: Image.Image, path: Path) -> int:
    path.parent.mkdir(parents=True, exist_ok=True)
    # EXIF/GPS yazılmaz: exif parametresi verilmiyor, metadata taşınmıyor
    img.convert("RGB").save(path, "JPEG", quality=QUALITY, progressive=True, optimize=True)
    return path.stat().st_size


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--input", default=str(ROOT / "assets-src/me-original.jpg"))
    ap.add_argument("--out-desktop", default=str(ROOT / "public/me-hero.jpg"))
    ap.add_argument("--out-mobile", default=str(ROOT / "public/me-hero-mobile.jpg"))
    ap.add_argument("--css", default=str(ROOT / "src/app/globals.css"))
    ap.add_argument("--realesrgan", default=None, help="realesrgan-ncnn-vulkan binary yolu")
    a = ap.parse_args()

    src = Path(a.input)
    img = Image.open(src).convert("RGB")  # EXIF yönü ve metadata taşınmaz
    print(f"Kaynak çözünürlük: {img.width}x{img.height}")
    night = night_color(Path(a.css))
    big, how = upscale(img, src, a.realesrgan)
    print(f"Büyütme: {how} -> {big.width}x{big.height}")

    for name, im, out in (("masaüstü", make_desktop(big, night), Path(a.out_desktop)),
                          ("mobil", make_mobile(big, night), Path(a.out_mobile))):
        size = save(im, out)
        flag = "  !! 500 KB'ı aşıyor" if size > MAX_BYTES else ""
        print(f"{name}: {out} {im.width}x{im.height} {size/1024:.0f} KB{flag}")


if __name__ == "__main__":
    main()

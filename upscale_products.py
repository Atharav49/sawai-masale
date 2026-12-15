import shutil
from pathlib import Path
from PIL import Image, ImageEnhance, ImageFilter

# Configuration
SOURCE_DIR = Path("assets/products")
BACKUP_DIR = Path("assets/products_backup")
TARGET_MAX_SIDE = 900          # Upscale images whose longest side is below 900px
SUPPORTED_EXTS = {".jpg", ".jpeg", ".png", ".webp"}


def enhance_image(img: Image.Image) -> Image.Image:
    width, height = img.size
    longest_side = max(width, height)

    # Upscale only if smaller than target resolution
    if longest_side < TARGET_MAX_SIDE:
        scale = TARGET_MAX_SIDE / longest_side
        new_size = (round(width * scale), round(height * scale))
        img = img.resize(new_size, Image.Resampling.LANCZOS)

    # Preserve alpha channel if present (PNG / WebP)
    has_alpha = img.mode in ("RGBA", "LA") or (
        img.mode == "P" and "transparency" in img.info
    )
    if has_alpha:
        rgba = img.convert("RGBA")
        r, g, b, a = rgba.split()
        rgb = Image.merge("RGB", (r, g, b))
        rgb = apply_sharpening(rgb)
        r2, g2, b2 = rgb.split()
        return Image.merge("RGBA", (r2, g2, b2, a))

    rgb = img.convert("RGB")
    return apply_sharpening(rgb)


def apply_sharpening(rgb: Image.Image) -> Image.Image:
    # UnsharpMask brings out crisp Devanagari/English packet typography without halos
    rgb = rgb.filter(ImageFilter.UnsharpMask(radius=1.4, percent=135, threshold=3))
    rgb = ImageEnhance.Sharpness(rgb).enhance(1.15)
    rgb = ImageEnhance.Contrast(rgb).enhance(1.04)
    return rgb


def main():
    if not SOURCE_DIR.exists():
        print(f"Folder not found: {SOURCE_DIR.resolve()}")
        return

    BACKUP_DIR.mkdir(parents=True, exist_ok=True)
    processed = 0
    skipped = 0

    for file_path in sorted(SOURCE_DIR.rglob("*")):
        if not file_path.is_file() or file_path.suffix.lower() not in SUPPORTED_EXTS:
            continue

        rel_path = file_path.relative_to(SOURCE_DIR)
        backup_path = BACKUP_DIR / rel_path
        backup_path.parent.mkdir(parents=True, exist_ok=True)

        # Back up original before modifying
        if not backup_path.exists():
            shutil.copy2(file_path, backup_path)

        with Image.open(file_path) as img:
            orig_size = img.size
            if max(orig_size) >= TARGET_MAX_SIDE:
                skipped += 1
                continue

            enhanced = enhance_image(img)
            new_size = enhanced.size

            ext = file_path.suffix.lower()
            if ext in {".jpg", ".jpeg"}:
                enhanced.save(file_path, format="JPEG", quality=92, optimize=True)
            elif ext == ".webp":
                enhanced.save(file_path, format="WEBP", quality=92, method=6)
            else:
                enhanced.save(file_path, format="PNG", optimize=True)

            processed += 1
            print(f"Enhanced: {rel_path}  ({orig_size[0]}x{orig_size[1]} -> {new_size[0]}x{new_size[1]})")

    print(f"\nDone! Upscaled & sharpened {processed} images ({skipped} already >= {TARGET_MAX_SIDE}px).")
    print(f"Original backups saved in: {BACKUP_DIR.resolve()}")


if __name__ == "__main__":
    main()
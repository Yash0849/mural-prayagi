from pathlib import Path
from shutil import copy2

from PIL import Image, ImageEnhance, ImageFilter, ImageOps


ROOT = Path(__file__).resolve().parents[1]
HERO_DIR = ROOT / "images" / "hero"
ORIGINALS_DIR = HERO_DIR / "originals"
OUTPUT_SIZE = (1920, 1080)


def center_crop_16_9(image: Image.Image) -> Image.Image:
    width, height = image.size
    target_ratio = 16 / 9
    if width / height > target_ratio:
        crop_width = round(height * target_ratio)
        left = (width - crop_width) // 2
        return image.crop((left, 0, left + crop_width, height))
    crop_height = round(width / target_ratio)
    top = (height - crop_height) // 2
    return image.crop((0, top, width, top + crop_height))


def main() -> None:
    ORIGINALS_DIR.mkdir(parents=True, exist_ok=True)
    rows = []

    for number in range(1, 7):
        root_sources = [
            path for path in HERO_DIR.glob(f"slide-{number}.*")
            if path.is_file() and path.suffix.lower() in {".jpeg", ".jpg", ".png", ".webp"}
            and path.stem == f"slide-{number}"
        ]
        backup_sources = [
            path for path in ORIGINALS_DIR.glob(f"slide-{number}.*")
            if path.is_file() and path.suffix.lower() in {".jpeg", ".jpg", ".png", ".webp"}
        ]
        matches = backup_sources or root_sources
        if len(matches) != 1:
            raise RuntimeError(
                f"Expected one original source for slide-{number}, found: "
                f"{[path.name for path in matches]}"
            )

        source = matches[0]
        backup = ORIGINALS_DIR / source.name
        if source.parent == HERO_DIR and not backup.exists():
            copy2(source, backup)

        with Image.open(source) as opened:
            original_size = opened.size
            image = ImageOps.exif_transpose(opened).convert("RGB")

        cropped = center_crop_16_9(image)
        cropped_size = cropped.size
        output = HERO_DIR / f"slide-{number}.webp"
        resized = cropped.resize(OUTPUT_SIZE, Image.Resampling.LANCZOS)
        resized = ImageEnhance.Contrast(resized).enhance(1.03)
        resized = resized.filter(
            ImageFilter.UnsharpMask(radius=1.2, percent=115, threshold=3)
        )
        resized.save(output, "WEBP", quality=88, method=6)
        rows.append(
            (source.name, original_size, cropped_size, output.name, OUTPUT_SIZE, output.stat().st_size)
        )

    print("Original resolution vs. generated WebP dimensions and sizes")
    print(f"{'Source':<16} {'Original':<15} {'16:9 crop':<15} {'Output':<23} {'Dimensions':<13} {'Size':>10}")
    print("-" * 100)
    for source, original, crop, output, dimensions, size in rows:
        print(
            f"{source:<16} {original[0]}x{original[1]:<10} "
            f"{crop[0]}x{crop[1]:<10} {output:<23} "
            f"{dimensions[0]}x{dimensions[1]:<8} {size / 1024:>8.1f} KB"
        )

if __name__ == "__main__":
    main()

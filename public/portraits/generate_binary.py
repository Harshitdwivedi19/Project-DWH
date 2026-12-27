from pathlib import Path
from PIL import (
    Image,
    ImageDraw,
    ImageFont,
    ImageOps,
    ImageEnhance,
)
from rembg import remove, new_session
import cv2
import numpy as np
import random

# ==================================================
# CONFIGURATION
# ==================================================

SIZE = 1600
CELL = 8

FOREGROUND = (235, 238, 232)
ACCENT = (200, 243, 107)

ACCENT_PROBABILITY = 0.05
ALPHA_THRESHOLD = 0.80
CONTRAST = 1.25
GAMMA = 0.85

BASE = Path(__file__).resolve().parent

FILES = [
    ("me.webp", "me-binary.png"),
    ("me1.webp", "me1-binary.png"),
]

random.seed(42)

# ==================================================
# FONT LOADING
# ==================================================

def load_font():
    fonts = [
        "/System/Library/Fonts/Menlo.ttc",
        "/System/Library/Fonts/Monaco.ttf",
        "C:/Windows/Fonts/consola.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
    ]

    for font in fonts:
        if Path(font).exists():
            return ImageFont.truetype(font, CELL)

    return ImageFont.load_default(size=CELL)

FONT = load_font()

# ==================================================
# MANUAL HEADSHOT SELECTION
# ==================================================

def select_headshot(image, filename):

    # Display transparent areas using a dark background
    background = Image.new(
        "RGBA",
        image.size,
        (17, 19, 24, 255)
    )

    preview_image = Image.alpha_composite(
        background, image
    ).convert("RGB")

    preview = np.array(preview_image)

    scale = min(1000 / max(image.size), 1)

    preview = cv2.resize(
        preview,
        None,
        fx=scale,
        fy=scale,
        interpolation=cv2.INTER_AREA
    )

    preview = cv2.cvtColor(
        preview,
        cv2.COLOR_RGB2BGR
    )

    print(f"\nSelect headshot: {filename}")
    print("Include hair, face, glasses and upper neck.")
    print("Exclude shoulders and clothing.")
    print("Press ENTER to confirm.")

    x, y, w, h = cv2.selectROI(
        "Select headshot - ENTER to confirm",
        preview,
        showCrosshair=True,
        fromCenter=False
    )

    cv2.destroyAllWindows()

    if w == 0 or h == 0:
        raise ValueError("Headshot selection cancelled.")

    return image.crop((
        int(x / scale),
        int(y / scale),
        int((x + w) / scale),
        int((y + h) / scale)
    ))

# ==================================================
# AI BACKGROUND REMOVAL
# ==================================================

def remove_background(image, session):

    foreground = remove(
        image,
        session=session,
        alpha_matting=True,
        alpha_matting_foreground_threshold=240,
        alpha_matting_background_threshold=10,
        alpha_matting_erode_size=5,
        post_process_mask=True
    )

    return foreground.convert("RGBA")

# ==================================================
# BINARY PORTRAIT GENERATOR
# ==================================================

def generate_binary(source, destination, session):

    if not source.exists():
        raise FileNotFoundError(
            f"Source image not found: {source}"
        )

    print(f"\nProcessing: {source.name}")

    # Load original photograph
    with Image.open(source) as original:
        original = ImageOps.exif_transpose(
            original
        ).convert("RGB")

    # Remove original photographic background
    print("Removing background...")

    foreground = remove_background(
        original,
        session
    )

    # Select only the head
    head = select_headshot(
        foreground,
        source.name
    )

    # Remove weak segmentation artefacts
    alpha_array = np.array(
        head.getchannel("A")
    )

    alpha_array[alpha_array < 40] = 0

    head.putalpha(
        Image.fromarray(alpha_array)
    )

    # Remove empty transparent margins
    bbox = head.getchannel("A").getbbox()

    if bbox is None:
        raise ValueError(
            "No foreground detected."
        )

    head = head.crop(bbox)

    # Resize while preserving proportions
    max_width = int(SIZE * 0.90)
    max_height = int(SIZE * 0.94)

    scale = min(
        max_width / head.width,
        max_height / head.height
    )

    head = head.resize(
        (
            max(1, round(head.width * scale)),
            max(1, round(head.height * scale))
        ),
        Image.Resampling.LANCZOS
    )

    # Extract foreground transparency
    alpha = head.getchannel("A")

    # Convert facial details to grayscale
    gray = ImageOps.grayscale(
        head.convert("RGB")
    )

    gray = ImageOps.autocontrast(
        gray,
        cutoff=1,
        mask=alpha
    )

    gray = ImageEnhance.Contrast(
        gray
    ).enhance(CONTRAST)

    # Create separate luminance and mask canvases
    luminance = Image.new(
        "L",
        (SIZE, SIZE),
        0
    )

    silhouette = Image.new(
        "L",
        (SIZE, SIZE),
        0
    )

    offset = (
        (SIZE - head.width) // 2,
        (SIZE - head.height) // 2
    )

    luminance.paste(gray, offset)
    silhouette.paste(alpha, offset)

    # Convert images into a binary character grid
    grid_size = SIZE // CELL

    pixels = np.asarray(
        luminance.resize(
            (grid_size, grid_size),
            Image.Resampling.LANCZOS
        )
    )

    masks = np.asarray(
        silhouette.resize(
            (grid_size, grid_size),
            Image.Resampling.BOX
        )
    )

    # Fully transparent output canvas
    output = Image.new(
        "RGBA",
        (SIZE, SIZE),
        (0, 0, 0, 0)
    )

    draw = ImageDraw.Draw(output)

    print("Rendering binary characters...")

    # Render only foreground characters
    for row in range(grid_size):

        for col in range(grid_size):

            coverage = (
                float(masks[row, col]) / 255
            )

            # Skip background completely
            if coverage < ALPHA_THRESHOLD:
                continue

            brightness = (
                float(pixels[row, col]) / 255
            )

            # Preserve darker facial features and hair
            intensity = (
                0.08 + 0.92 * brightness ** GAMMA
            )

            # Subtle electric-lime accents
            color = (
                ACCENT
                if random.random() < ACCENT_PROBABILITY
                else FOREGROUND
            )

            opacity = int(
                255 * intensity * coverage
            )

            opacity = max(
                0,
                min(255, opacity)
            )

            character = random.choice("01")

            x = col * CELL + CELL // 2
            y = row * CELL + CELL // 2

            draw.text(
                (x, y),
                character,
                font=FONT,
                fill=(*color, opacity),
                anchor="mm"
            )

    # Prevent glyphs from extending beyond the silhouette
    final_alpha = np.asarray(
        output.getchannel("A")
    ).astype(np.float32)

    foreground_alpha = np.asarray(
        silhouette
    ).astype(np.float32) / 255

    final_alpha = (
        final_alpha * foreground_alpha
    ).astype(np.uint8)

    output.putalpha(
        Image.fromarray(final_alpha)
    )

    # Save transparent PNG
    output.save(
        destination,
        format="PNG",
        optimize=True
    )

    print(f"Successfully created: {destination.name}")
    print(f"Resolution: {SIZE} x {SIZE}")
    print("Background: Transparent")

# ==================================================
# MAIN EXECUTION
# ==================================================

def main():

    print("=" * 55)
    print("DWH BINARY HEADSHOT GENERATOR")
    print("=" * 55)

    print("\nLoading background removal model...")

    session = new_session(
        "isnet-general-use"
    )

    successful = 0

    for source_name, destination_name in FILES:

        try:

            generate_binary(
                BASE / source_name,
                BASE / destination_name,
                session
            )

            successful += 1

        except Exception as error:

            print(
                f"\nError processing {source_name}:"
            )

            print(error)

    print("\n" + "=" * 55)
    print(f"Generated {successful}/{len(FILES)} portraits.")
    print(f"Output directory: {BASE}")
    print("=" * 55)

if __name__ == "__main__":
    main()
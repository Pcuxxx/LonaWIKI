from collections import deque
from io import BytesIO
from pathlib import Path
from urllib.request import Request, urlopen

from PIL import Image

SOURCE_URL = (
    "https://ik.imagekit.io/x2dirkim6/images/avatars/characters/"
    "character_avatar_hRUzyZCx9.webp?tr=w-3840"
)
OUTPUT = Path("public/images/lona-pixel-portrait.png")
CREDIT = Path("public/images/lona-pixel-portrait-source.txt")


def near_white_background(pixel):
    red, green, blue, alpha = pixel
    return (
        alpha > 0
        and min(red, green, blue) >= 222
        and max(red, green, blue) - min(red, green, blue) <= 32
    )


def remove_connected_white(image):
    pixels = image.load()
    width, height = image.size
    alpha = image.getchannel("A")
    alpha_min, _ = alpha.getextrema()

    # An already-transparent source should stay untouched.
    if alpha_min < 255:
        return image

    visited = bytearray(width * height)
    queue = deque()

    def enqueue(x, y):
        index = y * width + x
        if not visited[index] and near_white_background(pixels[x, y]):
            visited[index] = 1
            queue.append((x, y))

    for x in range(width):
        enqueue(x, 0)
        enqueue(x, height - 1)
    for y in range(height):
        enqueue(0, y)
        enqueue(width - 1, y)

    while queue:
        x, y = queue.popleft()
        red, green, blue, _ = pixels[x, y]
        light = min(red, green, blue)

        # Remove the white matte softly at its edge, while preserving the
        # cream skin and tunic because they are not neutral white.
        new_alpha = max(0, min(255, int((250 - light) * (255 / 28))))
        if new_alpha < 8:
            pixels[x, y] = (red, green, blue, 0)
        else:
            # Unblend the foreground from a white background to avoid a halo.
            channels = []
            for channel in (red, green, blue):
                foreground = int((channel * 255 - 255 * (255 - new_alpha)) / new_alpha)
                channels.append(max(0, min(255, foreground)))
            pixels[x, y] = (*channels, new_alpha)

        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= nx < width and 0 <= ny < height:
                enqueue(nx, ny)

    return image


def main():
    request = Request(
        SOURCE_URL,
        headers={
            "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
            "Referer": "https://www.tryspellbound.com/app/characters/6835/lona-falldin",
            "Origin": "https://www.tryspellbound.com",
            "Accept": "image/avif,image/webp,image/png,image/*",
        },
    )
    with urlopen(request, timeout=40) as response:
        payload = response.read()
        content_type = response.headers.get("Content-Type", "")
        if not content_type.startswith("image/"):
            raise RuntimeError(f"Portrait source returned unexpected content type: {content_type}")

    image = Image.open(BytesIO(payload)).convert("RGBA")
    if image.width < 128 or image.height < 128:
        raise RuntimeError(f"Portrait source is unexpectedly small: {image.size}")

    image = remove_connected_white(image)
    bounds = image.getchannel("A").getbbox()
    if not bounds:
        raise RuntimeError("Could not isolate Lona from the source image")

    # Retain a small transparent margin so the cloak and braids are not clipped.
    left, top, right, bottom = bounds
    padding = 8
    crop = (
        max(0, left - padding),
        max(0, top - padding),
        min(image.width, right + padding),
        min(image.height, bottom + padding),
    )
    image = image.crop(crop)

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    image.save(OUTPUT, format="PNG", optimize=True)

    CREDIT.write_text(
        "Pixel portrait of Lona, sourced from the Lona Falldin character portrait "
        "published on Spellbound. The same red-cloak, braided-hair portrait is "
        "visible in LonaRPG community screenshots. The surrounding white matte "
        "was removed for the wiki layout; the pixel art itself was not redrawn.\n"
        "Source: " + SOURCE_URL + "\\n",
        encoding="utf-8",
    )
    print(f"Prepared Lona pixel portrait: {image.size[0]}x{image.size[1]} -> {OUTPUT}")


if __name__ == "__main__":
    main()

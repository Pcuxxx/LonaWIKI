from collections import deque
from io import BytesIO
from pathlib import Path
from statistics import median
from urllib.error import URLError, HTTPError
from urllib.request import Request, urlopen

from PIL import Image

SOURCES = [
    {
        "name": "Spellbound Lona portrait",
        "url": (
            "https://ik.imagekit.io/x2dirkim6/images/avatars/characters/"
            "character_avatar_hRUzyZCx9.webp?tr=w-3840"
        ),
        "referer": "https://www.tryspellbound.com/app/characters/6835/lona-falldin",
    },
    {
        "name": "LonaRPG pixel portrait shared under #LonaRPG",
        "url": "https://pbs.twimg.com/media/F-uqIM9WwAA8O81.png",
        "referer": "https://x.com/",
    },
]

OUTPUT = Path("public/images/lona-pixel-portrait.png")
CREDIT = Path("public/images/lona-pixel-portrait-source.txt")


def download_source():
    errors = []
    for source in SOURCES:
        request = Request(
            source["url"],
            headers={
                "User-Agent": (
                    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
                    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
                ),
                "Referer": source["referer"],
                "Accept": "image/avif,image/webp,image/png,image/*,*/*;q=0.8",
            },
        )
        try:
            with urlopen(request, timeout=40) as response:
                payload = response.read()
                if len(payload) < 2048:
                    raise RuntimeError(f"source is too small ({len(payload)} bytes)")
                return source, payload
        except (HTTPError, URLError, TimeoutError, RuntimeError) as error:
            errors.append(f'{source["name"]}: {error}')

    raise RuntimeError("No Lona portrait source could be downloaded: " + " | ".join(errors))


def background_color_from_corners(image):
    pixels = image.load()
    width, height = image.size
    points = [
        (0, 0), (width - 1, 0), (0, height - 1), (width - 1, height - 1),
        (width // 2, 0), (width // 2, height - 1),
        (0, height // 2), (width - 1, height // 2),
    ]
    colors = [pixels[x, y][:3] for x, y in points]
    return tuple(int(median([color[channel] for color in colors])) for channel in range(3))


def color_distance(first, second):
    return sum((first[index] - second[index]) ** 2 for index in range(3)) ** 0.5


def remove_connected_background(image):
    alpha_min, _ = image.getchannel("A").getextrema()
    if alpha_min < 255:
        return image

    width, height = image.size
    pixels = image.load()
    background = background_color_from_corners(image)

    def is_background(pixel):
        if pixel[3] == 0:
            return True
        # The source portraits use a flat neutral canvas. Ignore saturated
        # pixels so cream skin, green eyes and the red cloak are not keyed out.
        rgb = pixel[:3]
        neutral = max(rgb) - min(rgb) <= 38
        return neutral and color_distance(rgb, background) <= 48

    visited = bytearray(width * height)
    queue = deque()

    def enqueue(x, y):
        index = y * width + x
        if not visited[index] and is_background(pixels[x, y]):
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
        distance = color_distance((red, green, blue), background)
        new_alpha = max(0, min(255, int((distance - 5) * (255 / 38))))

        if new_alpha < 8:
            pixels[x, y] = (red, green, blue, 0)
        else:
            channels = []
            for channel, background_channel in zip((red, green, blue), background):
                foreground = int(
                    (channel * 255 - background_channel * (255 - new_alpha)) / new_alpha
                )
                channels.append(max(0, min(255, foreground)))
            pixels[x, y] = (*channels, new_alpha)

        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= nx < width and 0 <= ny < height:
                enqueue(nx, ny)

    return image


def main():
    source, payload = download_source()
    image = Image.open(BytesIO(payload)).convert("RGBA")
    if image.width < 128 or image.height < 128:
        raise RuntimeError(f"Portrait source is unexpectedly small: {image.size}")

    image = remove_connected_background(image)
    bounds = image.getchannel("A").getbbox()
    if not bounds:
        raise RuntimeError("Could not isolate Lona from the source image")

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
        "Pixel portrait of Lona. Source: " + source["name"] + ". "
        "Only the connected flat background was removed; the character was not redrawn.\n"
        "Source URL: " + source["url"] + "\n",
        encoding="utf-8",
    )
    print(
        f'Prepared pixel-art Lona portrait from {source["name"]}: '
        f'{image.size[0]}x{image.size[1]} -> {OUTPUT}'
    )


if __name__ == "__main__":
    main()

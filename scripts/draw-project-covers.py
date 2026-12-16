"""Draw the original decorative project diagrams. Requires Pillow and DejaVu fonts."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parents[1] / "public" / "projects"
FONT_DIR = Path("/usr/share/fonts/truetype/dejavu")
WIDTH, HEIGHT = 960, 540


def font(family, size):
    return ImageFont.truetype(str(FONT_DIR / f"DejaVu{family}.ttf"), size)


class Cover:
    def __init__(self, title, subtitle, accent, tint, edge):
        self.image = Image.new("RGB", (WIDTH, HEIGHT), "#fafafa")
        self.draw = ImageDraw.Draw(self.image)
        self.accent, self.tint, self.edge = accent, tint, edge
        for x in range(0, WIDTH, 40):
            self.draw.line((x, 0, x, HEIGHT), fill="#eaeaea", width=1)
        for y in range(0, HEIGHT, 40):
            self.draw.line((0, y, WIDTH, y), fill="#eaeaea", width=1)
        self.text((480, 61), subtitle.upper(), "SansMono", 18, accent)
        self.text((480, 114), title, "Serif-Bold", 43, "#232329")

    def text(self, position, message, family="Sans", size=22, fill="#27272e", anchor="mm"):
        self.draw.text(position, message, font=font(family, size), fill=fill, anchor=anchor)

    def box(self, bounds, fill="#ffffff", radius=11):
        self.draw.rounded_rectangle(bounds, radius=radius, fill=fill, outline=self.edge, width=2)

    def line(self, points, fill=None, width=2):
        self.draw.line(points, fill=fill or self.accent, width=width, joint="curve")

    def arrow(self, start, finish):
        x, y = finish
        self.line([start, finish])
        self.line([(x-9, y-7), finish, (x-9, y+7)])

    def lines(self, x, y, lengths, gap=17):
        for position, length in enumerate(lengths):
            top = y + position * gap
            self.draw.rounded_rectangle((x, top, x+length, top+4), radius=2, fill=self.edge)

    def finish(self, name):
        self.text((916, 502), "@arpitronics", "SansMono", 16, "#55555b", "rm")
        self.image.save(OUT / f"{name}.webp", quality=91, method=6)


def draw_nexus():
    cover = Cover("Nexus", "Retrieval-augmented generation", "#4f579d", "#e9ebfa", "#aeb4db")
    for x, name in [(102, "Query"), (375, "Retrieval"), (650, "Response")]:
        cover.box((x, 200, x+208, 414))
        cover.text((x+104, 381), name, "SansMono", 19, cover.accent)
    cover.arrow((310, 294), (375, 294))
    cover.arrow((583, 294), (650, 294))
    cover.box((151, 257, 263, 320), cover.tint)
    cover.lines(168, 274, [77, 53], 14)
    for row in [(418, 247, 542, 328), (429, 257, 553, 338), (440, 267, 564, 348)]:
        cover.box(row, cover.tint)
    cover.lines(459, 288, [81, 65, 75], 15)
    cover.box((699, 252, 809, 330), cover.tint)
    cover.lines(715, 269, [75, 66, 43], 15)
    cover.finish("nexus")


def draw_hack_buddy():
    cover = Cover("Hack-Buddy", "Hackathon collaboration", "#62567d", "#ede9f4", "#c0b5ce")
    for x, label in [(105, "Discover"), (370, "Form a team"), (635, "Collaborate")]:
        cover.box((x, 203, x + 220, 410))
        cover.box((x + 20, 226, x + 200, 268), cover.tint)
        cover.text((x + 110, 247), label, "SansMono", 18, cover.accent)
        for y, width in [(291, 110), (322, 130), (355, 87)]:
            cover.draw.ellipse((x + 37, y - 4, x + 49, y + 8), fill=cover.accent)
            cover.lines(x + 65, y, [width])
    cover.arrow((325, 312), (370, 312))
    cover.arrow((590, 312), (635, 312))
    cover.finish("hack-buddy")


def draw_health():
    cover = Cover("Health Risk Prediction", "Machine learning", "#356954", "#e7f0eb", "#a6c4b5")
    cover.box((150, 195, 510, 413))
    cover.text((178, 222), "Model workflow", "SansMono", 17, cover.accent, "lm")
    cover.line([(152, 247), (508, 247)], cover.edge)
    for x, y in [(199, 276), (199, 319), (199, 361)]:
        cover.draw.ellipse((x, y, x+13, y+13), fill=cover.accent)
        cover.lines(x+30, y+3, [89])
    for y in [283, 325, 368]:
        cover.line([(340, y), (390, 325), (444, 325)], cover.edge)
    cover.draw.ellipse((432, 313, 456, 337), fill=cover.tint, outline=cover.accent, width=2)
    cover.arrow((510, 325), (573, 325))
    cover.box((573, 249, 813, 389), cover.tint)
    cover.text((693, 282), "Risk prediction", "SansMono", 18, cover.accent)
    cover.line([(617, 337), (643, 337), (658, 314), (675, 350), (696, 330), (766, 330)], width=3)
    cover.finish("health")


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    draw_nexus()
    draw_hack_buddy()
    draw_health()

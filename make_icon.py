import os, math
from PIL import Image, ImageDraw

os.makedirs("assets", exist_ok=True)
size = 512
img = Image.new("RGBA", (size, size), (0, 77, 64, 255))
draw = ImageDraw.Draw(img)

cx, cy = size // 2, size // 2
for r in range(240, 0, -4):
    g = int(77 + (240 - r) * 0.25)
    b = int(64 + (240 - r) * 0.2)
    draw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(0, min(g, 160), min(b, 140), 255))

draw.ellipse((cx - 210, cy - 210, cx + 210, cy + 210), outline=(255, 213, 79, 255), width=12)
draw.ellipse((cx - 110, cy - 110, cx + 110, cy + 110), fill=(255, 213, 79, 255))
draw.ellipse((cx - 70, cy - 130, cx + 130, cy + 70), fill=(0, 95, 80, 255))

pts = []
for i in range(10):
    angle_deg = i * 36 - 90
    rad = math.radians(angle_deg)
    dist = 42 if i % 2 == 0 else 18
    pts.append((cx + 55 + dist * math.cos(rad), cy - 35 + dist * math.sin(rad)))
draw.polygon(pts, fill=(255, 213, 79, 255))

img.save("assets/icon.png")
print("Icon generated successfully")

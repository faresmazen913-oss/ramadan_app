import os, math
from PIL import Image, ImageDraw

size = 512
img = Image.new("RGBA", (size, size), (2, 31, 27, 255))
draw = ImageDraw.Draw(img)

for r in range(size//2, 0, -2):
    ratio = 1 - (r / (size//2))
    c = (int(2 + 8*ratio), int(31 + 60*ratio), int(27 + 50*ratio), 255)
    draw.ellipse([size//2-r, size//2-r, size//2+r, size//2+r], fill=c)

cx, cy = size//2, size//2
for angle in (0, 45):
    pts = [(cx + 175*math.cos(math.radians(angle + i*90)), cy + 175*math.sin(math.radians(angle + i*90))) for i in range(4)]
    draw.polygon(pts, outline=(255, 213, 79, 255), width=10)

draw.ellipse([cx-95, cy-95, cx+95, cy+95], fill=(255, 213, 79, 255))
draw.ellipse([cx-65, cy-110, cx+110, cy+75], fill=(6, 68, 60, 255))

star = [(cx + 52 + (32 if i%2==0 else 13)*math.cos(math.radians(-18 + i*36)), cy - 28 + (32 if i%2==0 else 13)*math.sin(math.radians(-18 + i*36))) for i in range(10)]
draw.polygon(star, fill=(255, 213, 79, 255))

res_sizes = {"mipmap-mdpi": 48, "mipmap-hdpi": 72, "mipmap-xhdpi": 96, "mipmap-xxhdpi": 144, "mipmap-xxxhdpi": 192}
for folder, px in res_sizes.items():
    p = f"android/app/src/main/res/{folder}"
    os.makedirs(p, exist_ok=True)
    img.resize((px, px), Image.LANCZOS).save(f"{p}/ic_launcher.png")
    img.resize((px, px), Image.LANCZOS).save(f"{p}/ic_launcher_round.png")
img.save("icon.png")

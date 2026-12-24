import math
from PIL import Image, ImageDraw, ImageFilter

S = 1024
img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
draw = ImageDraw.Draw(img)

# خلفية زمردية ملكية متدرجة
for y in range(S):
    r = int(3 + (y / S) * 10)
    g = int(42 + (y / S) * 45)
    b = int(38 + (y / S) * 40)
    draw.line([(0, y), (S, y)], fill=(r, g, b, 255))

# هالة ضوئية ذهبية في المنتصف
glow = Image.new("RGBA", (S, S), (0, 0, 0, 0))
gdraw = ImageDraw.Draw(glow)
gdraw.ellipse((212, 212, 812, 812), fill=(255, 213, 79, 55))
glow = glow.filter(ImageFilter.GaussianBlur(70))
img = Image.alpha_composite(img, glow)
draw = ImageDraw.Draw(img)

# نجمة إسلامية ثمانية هندسية (ربع الحزب) ذهبية
cx, cy = S // 2, S // 2
for angle_deg in:
    rad = math.radians(angle_deg)
    r_box = 285
    pts = []
    for dx, dy in [(-r_box, -r_box), (r_box, -r_box), (r_box, r_box), (-r_box, r_box)]:
        nx = cx + dx * math.cos(rad) - dy * math.sin(rad)
        ny = cy + dx * math.sin(rad) + dy * math.cos(rad)
        pts.append((nx, ny))
    draw.polygon(pts, outline=(255, 213, 79, 255), width=18)

# قبة المسجد والهلال الذهبي في المنتصف
draw.pieslice((372, 370, 652, 620), 180, 360, fill=(255, 213, 79, 255))
draw.rectangle((372, 495, 652, 560), fill=(212, 175, 55, 255))
# هلال فوق القبة
draw.ellipse((482, 285, 542, 345), fill=(255, 235, 130, 255))
draw.ellipse((495, 280, 550, 335), fill=(6, 58, 53, 255))
# مصحف مفتوح في القاعدة
draw.polygon([(380, 580), (512, 605), (512, 665), (380, 640)], fill=(255, 248, 225, 255), outline=(212, 175, 55, 255))
draw.polygon([(644, 580), (512, 605), (512, 665), (644, 640)], fill=(255, 248, 225, 255), outline=(212, 175, 55, 255))

import os
os.makedirs("assets/icon", exist_ok=True)
img.save("assets/icon/app_icon.png")
print("ROYAL_OCTAGRAM_ICON_CREATED")

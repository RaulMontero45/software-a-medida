"""Makes a share link for each business page, with its own WhatsApp/social preview.

WhatsApp and other apps build a link preview from the fixed tags in a page's HTML; they do not run its
JavaScript. catalogo.html carries one generic preview for every business, so a business link showed the
generic title and image. This script writes, for every business page that has its own products:

  c/<slug>/index.html  a tiny page with that business's title, description and preview image, which sends
                       the visitor straight on to demos/catalogo.html?b=<slug>
  c/<slug>/vista.jpg   a 1200x630 preview image: the business's logo, name and four of its products

The link to send is then https://software-a-medida-cr.vercel.app/c/<slug>

Run from the repository root after adding or changing a business:  python demos/negocios/compartir.py
Needs Pillow (pip install pillow). Uses fonts that come with Windows.
"""
import html
import math
import json
import os
from PIL import Image, ImageDraw, ImageFont, ImageOps

SITE = 'https://software-a-medida-cr.vercel.app'
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
NEG = os.path.join(ROOT, 'demos', 'negocios')
FONTS = os.path.join(os.environ.get('WINDIR', r'C:\Windows'), 'Fonts')
W, H = 1200, 630


def font(name, size):
    return ImageFont.truetype(os.path.join(FONTS, name), size)


def rgb(h):
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def light(c):
    r, g, b = c
    return (r * 299 + g * 587 + b * 114) / 1000 > 150


def wrap(draw, text, fnt, width):
    lines, line = [], ''
    for word in text.split():
        test = (line + ' ' + word).strip()
        if draw.textlength(test, font=fnt) <= width or not line:
            line = test
        else:
            lines.append(line)
            line = word
    if line:
        lines.append(line)
    return lines


def rounded(img, size, radius):
    img = ImageOps.fit(img.convert('RGB'), (size, size), Image.LANCZOS)
    mask = Image.new('L', (size, size), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size - 1, size - 1), radius, fill=255)
    return img, mask


def preview(slug, d):
    st = d.get('estilo', {})
    brand = rgb(d.get('color', '333333'))
    page = rgb(st.get('fondo', 'ffffff'))
    # The left half looks like the business's header: its brand color, or its light page color.
    band = brand if st.get('encabezado') == 'color' else page
    ink = (20, 20, 20) if light(band) else (255, 255, 255)
    accent = rgb(st.get('trazo', d.get('color', '333333')))
    img = Image.new('RGB', (W, H), page)
    dr = ImageDraw.Draw(img)
    dr.rectangle((0, 0, 560, H), fill=band)

    # Logo in a ring, as on the page.
    folder = os.path.join(NEG, slug)
    logo = Image.open(os.path.join(folder, d['logo']))
    ls = 230
    lg, mask = rounded(logo, ls, ls // 2)
    cx, cy = 280, 190
    for r, w in ((ls // 2 + 10, 4),):
        dr.ellipse((cx - r, cy - r, cx + r, cy + r), outline=accent, width=w)
    for i in range(60):

        a = i * 6 * math.pi / 180
        r = ls // 2 + 24
        x, y = cx + r * math.cos(a), cy + r * math.sin(a)
        dr.ellipse((x - 2.5, y - 2.5, x + 2.5, y + 2.5), fill=accent)
    img.paste(lg, (cx - ls // 2, cy - ls // 2), mask)

    # Name and tagline, centered under the logo.
    title = font('georgiab.ttf', 46)
    lines = wrap(dr, d['nombre'], title, 470)[:2]
    y = 352
    for ln in lines:
        dr.text((280, y), ln, font=title, fill=ink, anchor='ma')
        y += 56
    sub = font('segoeuib.ttf', 25)
    for ln in wrap(dr, d.get('lema', ''), sub, 460)[:3]:
        dr.text((280, y + 6), ln, font=sub, fill=ink, anchor='ma')
        y += 33
    dr.text((280, H - 46), 'Vea el catálogo y haga su pedido', font=font('segoeuib.ttf', 22), fill=ink, anchor='ma')

    # Four of its products on the right, two by two.
    fotos = [p['foto'] for p in d['productos'] if p.get('foto')][:4]
    s, gap, x0, y0 = 285, 14, 590, 23
    for i, f in enumerate(fotos):
        ph, m = rounded(Image.open(os.path.join(folder, f)), s, 22)
        img.paste(ph, (x0 + (i % 2) * (s + gap), y0 + (i // 2) * (s + gap)), m)
    return img


PAGE = '''<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>{name} | Catálogo</title>
  <meta property="og:type" content="website">
  <meta property="og:url" content="{site}/c/{slug}">
  <meta property="og:title" content="{name}">
  <meta property="og:description" content="{desc}">
  <meta property="og:image" content="{site}/c/{slug}/vista.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta http-equiv="refresh" content="0; url={target}">
  <script>location.replace({target_js} + location.hash)</script>
</head>
<body>
  <p><a href="{target}">Ver el catálogo de {name}</a></p>
</body>
</html>
'''


def main():
    made = []
    for fn in sorted(os.listdir(NEG)):
        if not fn.endswith('.json'):
            continue
        slug = fn[:-5]
        d = json.load(open(os.path.join(NEG, fn), encoding='utf-8'))
        if not d.get('productos') or not d.get('logo'):
            continue
        out = os.path.join(ROOT, 'c', slug)
        os.makedirs(out, exist_ok=True)
        preview(slug, d).save(os.path.join(out, 'vista.jpg'), 'JPEG', quality=86, optimize=True)
        target = '/demos/catalogo.html?b=' + slug
        desc = (d.get('lema') or '').strip()
        desc = (desc + '. ' if desc and not desc.endswith('.') else desc + ' ') + 'Vea el catálogo y haga su pedido.'
        with open(os.path.join(out, 'index.html'), 'w', encoding='utf-8', newline='\n') as f:
            f.write(PAGE.format(name=html.escape(d['nombre']), desc=html.escape(desc.strip()), site=SITE, slug=slug,
                                target=html.escape(target), target_js=json.dumps(target)))
        made.append(slug)
    print(len(made), 'share links:', ', '.join(made))


if __name__ == '__main__':
    main()

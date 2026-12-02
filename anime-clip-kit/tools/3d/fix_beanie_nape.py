"""Repaint the dark, hole-like patch Meshy painted on Beanie's nape.
Usage: python3 fix_beanie_nape.py in.glb out.glb
Geometry is untouched: only texels on back-of-neck triangles that are neither
hood-grey nor beanie-black are painted a shaded skin tone."""
import sys, io, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from glbtool import load, acc, tex, save
src, dst = sys.argv[1], sys.argv[2]
j, b = load(src); p = j['meshes'][0]['primitives'][0]
pos = acc(j, b, p['attributes']['POSITION']); nor = acc(j, b, p['attributes']['NORMAL'])
uv = acc(j, b, p['attributes']['TEXCOORD_0']); idx = acc(j, b, p['indices']).reshape(-1, 3)
im = tex(j, b); arr = np.array(im).astype(int); H, W, _ = arr.shape
c = pos[idx].mean(1); n = nor[idx].mean(1); cuv = uv[idx].mean(1)
col = arr[np.clip((cuv[:, 1]*H).astype(int), 0, H-1), np.clip((cuv[:, 0]*W).astype(int), 0, W-1)]
lum = col.mean(1); r, bb = col[:, 0], col[:, 2]
region = (abs(c[:, 0]) < 0.15) & (c[:, 1] > 1.47) & (c[:, 1] < 1.59) & (c[:, 2] < 0.03) & (n[:, 2] < 0.3)
target = region & ~((lum < 40) & (bb >= r)) & ~((abs(r-bb) < 12) & (lum > 60))
mask = Image.new('L', (W, H), 0); dr = ImageDraw.Draw(mask)
for t in idx[target]: dr.polygon([(uv[k, 0]*W, uv[k, 1]*H) for k in t], fill=255)
m = np.array(mask.filter(ImageFilter.MaxFilter(5))) > 0
R, B = arr[..., 0], arr[..., 2]; L = arr.mean(2)
keep = ((L < 40) & (B >= R)) | ((abs(R-B) < 12) & (L > 60))
out = arr.copy(); out[m & ~keep] = (np.array([209, 169, 169])*0.85).astype(int)
buf = io.BytesIO(); Image.fromarray(out.astype(np.uint8)).save(buf, 'JPEG', quality=92)
save(dst, j, b, buf.getvalue()); print('repainted texels:', int((m & ~keep).sum()))

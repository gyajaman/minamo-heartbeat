import sys, numpy as np, cv2
# usage: convert.py src out [face COLORHEX]
src, out = sys.argv[1], sys.argv[2]
FACE = len(sys.argv) > 3 and sys.argv[3] == 'face'
import os
GID = os.path.basename(os.path.dirname(src))
CFG = {'mizuha': dict(tol=6, pockets=False, outline=True), 'mio': dict(tol=14, pockets=True, maxy=1.0, outline=True), 'kaede': dict(tol=14, pockets=True, maxy=0.55)}.get(GID, dict(tol=14, pockets=True, maxy=1.0))
K = 16
PW_, EYE_Y = 300, 116
im = cv2.imread(src, cv2.IMREAD_COLOR)
h, w = im.shape[:2]
_c0 = im[5, 5].astype(int); GREEN0 = _c0[1] > 180 and _c0[0] < 90 and _c0[2] < 90
import json as _json
FR = _json.load(open('/home/claude/game/art/framing.json')).get(os.path.basename(os.path.dirname(src)))
def _window(x0, y0, ww, hh):
    # crop a window from the source, padding with the corner background colour
    pad = np.zeros((hh, ww, 3), np.uint8); pad[:] = im[5, 5]
    sx0, sy0, sx1, sy1 = max(0, x0), max(0, y0), min(w, x0 + ww), min(h, y0 + hh)
    if sx1 > sx0 and sy1 > sy0: pad[sy0 - y0:sy1 - y0, sx0 - x0:sx1 - x0] = im[sy0:sy1, sx0:sx1]
    return pad
if FR:
    if len(sys.argv) > 3 and sys.argv[3] == 'face':
        side = int(FR['ed'] * 2.5); cy = int(FR['ey'] + FR['ed'] * 0.18)
        im = _window(FR['ex'] - side // 2, cy - side // 2, side, side)
    else:
        sc = 44.0 / FR['ed']; ww, hh = int(round(PW_ / sc)), int(round(272 / sc))
        im = _window(FR['ex'] - ww // 2, int(FR['ey'] - EYE_Y / sc), ww, hh)
    h, w = im.shape[:2]
mask = np.zeros((h + 2, w + 2), np.uint8)
flags = 8 | cv2.FLOODFILL_MASK_ONLY | cv2.FLOODFILL_FIXED_RANGE | (255 << 8)
for p in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1), (w // 2, 0)]:
    cv2.floodFill(im, mask, p, 0, (CFG['tol'],) * 3, (CFG['tol'],) * 3, flags)
bg = mask[1:-1, 1:-1] > 0
lum0 = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
if CFG.get('outline'):
    # background = everything reachable from the border without crossing the dark line art
    barrier = cv2.dilate((lum0 < 150).astype(np.uint8), np.ones((5, 5), np.uint8))
    n_, lab_ = cv2.connectedComponents((1 - barrier).astype(np.uint8), connectivity=4)
    bgc_ = im[5, 5].astype(np.int16)
    isbg = np.abs(im.astype(np.int16) - bgc_).max(-1) <= 9
    seeds = np.zeros_like(isbg); seeds[0] = True; seeds[:int(h * 0.9), 0] = True; seeds[:int(h * 0.9), -1] = True
    edge_l = np.unique(lab_[seeds & isbg])
    reach = np.isin(lab_, edge_l[edge_l > 0])
    # grow back over the 2px of barrier padding that is not actual ink
    reach = reach | (cv2.dilate(reach.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool) & (lum0 >= 150))
    bg = reach
c5 = im[5, 5].astype(int)
GREEN = GREEN0
if GREEN:
    b_, g_, r_ = [im[..., i].astype(np.int16) for i in range(3)]
    gd = g_ - np.maximum(r_, b_)
    cand_ = gd > 70
    n_, lab_, st_, _ = cv2.connectedComponentsWithStats(cand_.astype(np.uint8), 8)
    border = np.unique(np.concatenate([lab_[0], lab_[-1], lab_[:, 0], lab_[:, -1]]))
    neon = ((g_ > 200) & (r_ < 90) & (b_ < 90)).astype(np.float64)
    nfrac = np.bincount(lab_.ravel(), neon.ravel(), n_) / np.maximum(st_[:, cv2.CC_STAT_AREA], 1)
    okc = nfrac > 0.6; okc[border] = True; okc[0] = False
    bg = okc[lab_] & cand_
    n_, lab_, st_, _ = cv2.connectedComponentsWithStats((~bg).astype(np.uint8), 8)
    keep = np.zeros(n_, bool); keep[1:] = st_[1:, cv2.CC_STAT_AREA] > 400
    bg |= ~keep[lab_] & ~bg
    near = cv2.dilate(bg.astype(np.uint8), np.ones((9, 9), np.uint8)).astype(bool) & ~bg
    sp = near & (gd > 0)
    im = im.copy(); im[..., 1][sp] = np.maximum(r_, b_)[sp].astype(np.uint8)
lum0 = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
box = (slice(int(h * .9), None), slice(int(w * .9), None))
if not GREEN: bg[box] |= lum0[box] > 200
bgc = im[5, 5].astype(np.int16)
d0 = np.abs(im.astype(np.int16) - bgc).max(-1)
n, lab, st, _ = cv2.connectedComponentsWithStats((d0 <= 6).astype(np.uint8), 8)
big = (st[:, cv2.CC_STAT_AREA] > 2500) & bool(CFG['pockets']) & (not GREEN) & (st[:, 1] + st[:, 3] <= CFG.get('maxy', 1.0) * h + 1); big[0] = False
bg |= big[lab]
n, lab, st, _ = cv2.connectedComponentsWithStats((d0 <= 10).astype(np.uint8), 8)
ar = st[:, cv2.CC_STAT_AREA]
small = (ar > 40) & (ar <= 4000); small[0] = False
imf32 = im.astype(np.float32).reshape(-1, 3); labf = lab.reshape(-1)
sums = np.zeros((n, 3)); np.add.at(sums, labf, imf32)
means = sums / np.maximum(ar, 1)[:, None]
uniform = np.abs(means - bgc[None, :].astype(np.float64)).max(1) <= 4
# reject pockets that sit next to skin (eye whites, teeth): check a ring around each
skin = ((im[..., 2].astype(np.int16) - im[..., 0] > 25) & (lum0 > 140)).astype(np.uint8)
cand = np.where(small & uniform)[0] if CFG['pockets'] and not GREEN else []
for i in cand:
    x, y, ww, hh = st[i, :4]
    if y + hh > CFG.get('maxy', 1.0) * h: continue
    x0, y0 = max(0, x - 8), max(0, y - 8)
    sub = (lab[y0:y + hh + 8, x0:x + ww + 8] == i).astype(np.uint8)
    ring = cv2.dilate(sub, np.ones((9, 9), np.uint8)) & (1 - sub)
    sk = skin[y0:y + hh + 8, x0:x + ww + 8][ring > 0].mean() if ring.any() else 0
    if sk < 0.25: bg |= lab == i
fg = cv2.erode((~bg).astype(np.uint8), np.ones((3, 3), np.uint8)).astype(np.float32)
dark = ((lum0 < 62) & (fg > 0)).astype(np.uint8)
fill = cv2.morphologyEx(((lum0 < 95) & (fg > 0)).astype(np.uint8), cv2.MORPH_OPEN, np.ones((15, 15), np.uint8)) & dark
fillz = cv2.dilate(fill, np.ones((7, 7), np.uint8))
sat0 = im.max(-1).astype(np.int16) - im.min(-1).astype(np.int16)
ink = ((dark > 0) & (fillz == 0) & (sat0 < 45)).astype(np.float32)
if FACE:
    hexc = sys.argv[4].lstrip('#'); fc = np.array([int(hexc[4:6], 16), int(hexc[2:4], 16), int(hexc[0:2], 16)], np.float32)
    if FR: sl = (slice(0, h), slice(0, w))
    else:
        S = int(w * 0.52); cx, cy = int(w * 0.55), int(h * 0.37)
        x0, y0 = max(0, cx - S // 2), max(0, cy - S // 2)
        sl = (slice(y0, y0 + S), slice(x0, x0 + S))
    imf = im[sl].astype(np.float32); f = (fg[sl] if GREEN else np.ones_like(fg[sl])); ink = ink[sl]
    imf = imf * f[..., None] + fc * (1 - f[..., None])
    W = H = 64
    col = cv2.resize(imf, (W, H), interpolation=cv2.INTER_AREA)
    inkd = cv2.resize(ink, (W, H), interpolation=cv2.INTER_AREA)
    alpha = np.ones((H, W), bool)
    line = inkd > 0.22
else:
    W, H = PW_, 272
    sh = max(H, round(h * W / w))
    ds = lambda a: cv2.resize(a, (W, sh), interpolation=cv2.INTER_AREA)
    col = ds(im.astype(np.float32) * fg[..., None]); a = ds(fg); inkd = ds(ink)
    col = col / np.maximum(a[..., None], 1e-4)
    col, a, inkd = col[:H], a[:H], inkd[:H]
    alpha = a > 0.5
    bgcf = bgc.astype(np.float32)
    raw = ds(im.astype(np.float32))[:H]
    edge0 = alpha & ~cv2.erode(alpha.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool)
    alpha &= ~(edge0 & (np.abs(raw - bgcf).max(-1) < 22))
    alpha &= ~((a < 0.8) & (np.abs(raw - bgcf).max(-1) < 30))
    line = (inkd > 0.20) & alpha
col = np.clip((col - 128) * 1.05 + 130, 0, 255)
# drop ink specks: ink pixels with no ink neighbour
k8 = np.ones((3, 3), np.float32); k8[1, 1] = 0
nb = cv2.filter2D(line.astype(np.float32), -1, k8, borderType=cv2.BORDER_CONSTANT)
line &= nb >= 1
def tolab(a): return cv2.cvtColor(np.clip(a, 0, 255).astype(np.uint8).reshape(-1, 1, 3), cv2.COLOR_BGR2Lab).reshape(-1, 3).astype(np.float32)
px = tolab(col[alpha & ~line])
chroma = np.hypot(px[:, 1] - 128, px[:, 2] - 128)
px = np.vstack([px] + [px[chroma > 22]] * 3 + [px[(chroma > 12) & (px[:, 2] < 122)]] * 6)
crit = (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 50, 0.3)
cv2.setRNGSeed(7)
_, _, centl = cv2.kmeans(px, K - 1, None, crit, 6, cv2.KMEANS_PP_CENTERS)
cent = cv2.cvtColor(np.clip(centl, 0, 255).astype(np.uint8).reshape(-1, 1, 3), cv2.COLOR_Lab2BGR).reshape(-1, 3).astype(np.float32)
import itertools
def snap(c):
    out = []
    for v in c:
        lo = np.floor(v / 17) * 17; best = None
        for d in itertools.product([0, 17], repeat=3):
            cand = np.clip(lo + np.array(d), 0, 255)
            e = ((tolab(cand[None]) - tolab(v[None])) ** 2).sum()
            if best is None or e < best[0]: best = (e, cand)
        out.append(best[1])
    return np.array(out, np.float32)
pal = np.unique(snap(cent), axis=0)
# rescue: small but distinct colours (irises, blush) get a slot from the least-used entry
pix = tolab(col[alpha & ~line])
for _ in range(8 if GREEN else 4):
    pl = tolab(pal); dd = ((pix[:, None, :] - pl[None]) ** 2).sum(-1)
    near = dd.argmin(1); err = dd.min(1)
    bad = pix[err > (11 if GREEN else 13) ** 2]
    if len(bad) < 8: break
    counts = np.bincount(near, minlength=len(pal))
    _, _, bc = cv2.kmeans(bad, 1, None, crit, 3, cv2.KMEANS_PP_CENTERS)
    newc = cv2.cvtColor(np.clip(bc, 0, 255).astype(np.uint8).reshape(1, 1, 3), cv2.COLOR_Lab2BGR).reshape(1, 3).astype(np.float32)
    pal[counts.argmin()] = snap(newc)[0]
# keep every distinct hue that covers a visible area (e.g. a coloured hair streak)
pc = pix; chr_ = np.hypot(pc[:, 1] - 128, pc[:, 2] - 128); hue = (np.degrees(np.arctan2(pc[:, 2] - 128, pc[:, 1] - 128)) + 360) % 360
hb = (hue // 30).astype(int)
_prot = set()
for bi in range(12):
    sel = (chr_ > (9 if 4 <= bi <= 6 else 18)) & (hb == bi)
    if sel.sum() < 0.0015 * len(pc): continue
    med = np.median(pc[sel], 0)
    pl = tolab(pal)
    if (((pl - med) ** 2).sum(1)).min() <= (7 if 4 <= bi <= 6 else 16) ** 2: continue
    d_ = ((pc[:, None, :] - pl[None]) ** 2).sum(-1); near_ = d_.argmin(1)
    cost = []
    for j in range(len(pal)):
        m_ = near_ == j
        if j in _prot: cost.append(np.inf); continue
        if not m_.any(): cost.append(0); continue
        cost.append((np.delete(d_[m_], j, axis=1).min(1) - d_[m_, j]).sum())
    newc = cv2.cvtColor(np.clip(med, 0, 255).astype(np.uint8).reshape(1, 1, 3), cv2.COLOR_Lab2BGR).reshape(1, 3).astype(np.float32)
    j_ = int(np.argmin(cost)); pal[j_] = snap(newc)[0]; _prot.add(j_)
inkc = np.array([[34, 17, 34]], np.float32)
pal = np.vstack([pal, inkc])
B = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]], np.float32) / 16 - 0.5
th = np.tile(B, (H // 4 + 1, W // 4 + 1))[:H, :W] * 26
c2 = col + th[..., None]
cl = tolab(c2).reshape(H, W, 3); pl = tolab(pal[:-1])
idx = (((cl[:, :, None, :] - pl[None, None, :, :]) ** 2) * np.array([1.0, 1.3, 1.3], np.float32)).sum(-1).argmin(-1)
idx[line] = len(pal) - 1
# despeckle: a pixel whose 8 neighbours are all one other colour takes that colour
for _ in range(2):
    P = np.pad(idx, 1, mode='edge')
    nbrs = np.stack([P[1 + dy:H + 1 + dy, 1 + dx:W + 1 + dx] for dy in (-1, 0, 1) for dx in (-1, 0, 1) if dy or dx])
    same = (nbrs == nbrs[0]).all(0) & (nbrs[0] != idx)
    idx = np.where(same, nbrs[0], idx)
outc = pal[idx]
rgba = np.dstack([outc, (alpha * 255).astype(np.float32)]).astype(np.uint8)
if not FACE:
    er = cv2.erode(alpha.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool)
    rgba[alpha & ~er, :3] = inkc[0]
else:
    rgba[[0, -1], :, :3] = 255; rgba[:, [0, -1], :3] = 255
cv2.imwrite(out, rgba)

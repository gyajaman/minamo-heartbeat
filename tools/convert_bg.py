import sys, itertools, numpy as np, cv2
src, out = sys.argv[1], sys.argv[2]
W, H, K = 640, (int(sys.argv[3]) if len(sys.argv) > 3 else 272), 16
im = cv2.imread(src); h, w = im.shape[:2]
# paint out the generator sparkle watermark in the bottom-right corner
cy0, cx0 = int(h * 0.88), int(w * 0.93)
corner = im[cy0:, cx0:]
g = cv2.cvtColor(corner, cv2.COLOR_BGR2GRAY).astype(np.int16)
med = cv2.medianBlur(corner, 31)
m = (g - cv2.cvtColor(med, cv2.COLOR_BGR2GRAY).astype(np.int16) > 18).astype(np.uint8)
m = cv2.dilate(m, np.ones((7, 7), np.uint8))
im[cy0:, cx0:] = cv2.inpaint(corner, m, 9, cv2.INPAINT_TELEA)
# crop to 640:272 aspect (centre), trimming the generator watermark corner area slightly
tw = w; th = int(round(w * H / W))
if th > h: th = h; tw = int(round(h * W / H))
y0 = (h - th) // 2; x0 = (w - tw) // 2
im = im[y0:y0 + th, x0:x0 + tw]
lum0 = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
_dk = (lum0 < 55).astype(np.uint8)
_k = max(9, int(round(lum0.shape[1] / 640 * 6)) | 1)
_fill = cv2.morphologyEx((lum0 < 85).astype(np.uint8), cv2.MORPH_OPEN, np.ones((_k, _k), np.uint8))
ink = cv2.resize((_dk & (1 - _fill)).astype(np.float32), (W, H), interpolation=cv2.INTER_AREA)
col = cv2.resize(im.astype(np.float32), (W, H), interpolation=cv2.INTER_AREA)
col = np.clip((col - 128) * 1.06 + 130, 0, 255)
def tolab(a): return cv2.cvtColor(np.clip(a, 0, 255).astype(np.uint8).reshape(-1, 1, 3), cv2.COLOR_BGR2Lab).reshape(-1, 3).astype(np.float32)
def fromlab(a): return cv2.cvtColor(np.clip(a, 0, 255).astype(np.uint8).reshape(-1, 1, 3), cv2.COLOR_Lab2BGR).reshape(-1, 3).astype(np.float32)
px = tolab(col)
chroma = np.hypot(px[:, 1] - 128, px[:, 2] - 128)
bright = px[:, 0] > 200
FOC = [float(v) for v in sys.argv[4].split(',')] if len(sys.argv) > 4 else None
fm = np.zeros((H, W), bool)
if FOC: fm[int(FOC[2] * H):int(FOC[3] * H), int(FOC[0] * W):int(FOC[1] * W)] = True
fm = fm.reshape(-1)
samp = np.vstack([px, px[chroma > 30], px[chroma > 30], px[bright & (chroma > 15)]] + ([px[fm]] * 3 if FOC else []))
crit = (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 50, 0.3)
cv2.setRNGSeed(3)
_, _, cl = cv2.kmeans(samp, K, None, crit, 4, cv2.KMEANS_PP_CENTERS)
def snap(c):
    res = []
    for v in c:
        lo = np.floor(v / 17) * 17; best = None
        for d in itertools.product([0, 17], repeat=3):
            cand = np.clip(lo + np.array(d), 0, 255); e = ((tolab(cand[None]) - tolab(v[None])) ** 2).sum()
            if best is None or e < best[0]: best = (e, cand)
        res.append(best[1])
    return np.array(res, np.float32)
pal = np.unique(snap(fromlab(cl)), axis=0)
for _ in range(3):  # rescue small distinct colours (lanterns, neon)
    pl = tolab(pal); dd = ((px[:, None] - pl[None]) ** 2).sum(-1); err = dd.min(1)
    bad = px[err > 16 ** 2]
    if len(bad) < 30: break
    cnt = np.bincount(dd.argmin(1), minlength=len(pal))
    _, _, bc = cv2.kmeans(bad, 1, None, crit, 2, cv2.KMEANS_PP_CENTERS)
    pal[cnt.argmin()] = snap(fromlab(bc))[0]
# keep each distinct hue that covers a visible area (e.g. a purple boat)
chr_ = np.hypot(px[:, 1] - 128, px[:, 2] - 128); hue = (np.degrees(np.arctan2(px[:, 2] - 128, px[:, 1] - 128)) + 360) % 360
hb = (hue // 30).astype(int)
prot = set()
passes = [(np.ones(len(px), bool), 20, 0.004, 18)] + ([(fm, 12, 0.012, 13)] if FOC else [])
for reg, cmin, amin, dmax in passes:
  for bi in range(12):
    sel = reg & (chr_ > cmin) & (hb == bi)
    if sel.sum() < amin * reg.sum(): continue
    q = px[sel]
    if reg is fm: cq = np.hypot(q[:, 1] - 128, q[:, 2] - 128); q = q[cq >= np.percentile(cq, 70)]
    med = np.median(q, 0); pl = tolab(pal)
    if (((pl - med) ** 2).sum(1)).min() <= dmax ** 2: continue
    d_ = ((px[:, None] - pl[None]) ** 2).sum(-1); near_ = d_.argmin(1)
    cost = []
    for j in range(len(pal)):
        m_ = near_ == j
        if j in prot: cost.append(1e18); continue
        if not m_.any(): cost.append(0); continue
        alt = np.delete(d_[m_], j, axis=1).min(1)
        cost.append((alt - d_[m_, j]).sum())
    j = int(np.argmin(cost)); pal[j] = snap(fromlab(med[None]))[0]; prot.add(j)
if len(sys.argv) > 5:
  for hx in sys.argv[5].split(','):
    v = np.array([int(hx[4:6], 16), int(hx[2:4], 16), int(hx[0:2], 16)], np.float32)
    pl = tolab(pal); vl = tolab(v[None])[0]
    if (((pl - vl) ** 2).sum(1)).min() <= 8 ** 2: continue
    d_ = ((px[:, None] - pl[None]) ** 2).sum(-1); near_ = d_.argmin(1); cost = []
    for j in range(len(pal)):
        m_ = near_ == j
        if j in prot: cost.append(1e18); continue
        if not m_.any(): cost.append(0); continue
        cost.append((np.delete(d_[m_], j, axis=1).min(1) - d_[m_, j]).sum())
    j = int(np.argmin(cost)); pal[j] = snap(v[None])[0]; prot.add(j)
B = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]], np.float32) / 16 - 0.5
th_ = np.tile(B, (H // 4 + 1, W // 4 + 1))[:H, :W] * 24
c2 = col + th_[..., None]
idx = (((tolab(c2).reshape(H, W, 1, 3) - tolab(pal)[None, None]) ** 2) * np.array([1, 1.3, 1.3], np.float32)).sum(-1).argmin(-1)
# darkest palette entry carries line art
dark = tolab(pal)[:, 0].argmin()
idx[ink > 0.35] = dark
for _ in range(2):
    P = np.pad(idx, 1, mode='edge')
    nb = np.stack([P[1 + dy:H + 1 + dy, 1 + dx:W + 1 + dx] for dy in (-1, 0, 1) for dx in (-1, 0, 1) if dy or dx])
    same = (nb == nb[0]).all(0) & (nb[0] != idx); idx = np.where(same, nb[0], idx)
cv2.imwrite(out, pal[idx].astype(np.uint8))

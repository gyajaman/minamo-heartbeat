import sys, cv2, numpy as np, base64
src, out, TW = sys.argv[1], sys.argv[2], int(sys.argv[3])
im = cv2.imread(src).astype(np.float32); b, g, r = im[..., 0], im[..., 1], im[..., 2]
key = (g - np.maximum(r, b))
a = np.clip(1 - (key - 40) / 60, 0, 1)
im[..., 1] = np.minimum(g, np.maximum(r, b) + 10)
h, w = a.shape; a[int(h * .85):, int(w * .9):] = 0
n, lab, st, _ = cv2.connectedComponentsWithStats((a > .5).astype(np.uint8))
keep = np.zeros_like(a, bool)
for i in range(1, n):
    if st[i, 4] > 400: keep |= lab == i
a = a * cv2.dilate(keep.astype(np.uint8), np.ones((9, 9), np.uint8))
ys, xs = np.where(a > .5); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
im, a = im[y0:y1, x0:x1], a[y0:y1, x0:x1]
TH = int(round(TW * (y1 - y0) / (x1 - x0)))
pre = im * a[..., None]
c = cv2.resize(pre, (TW, TH), interpolation=cv2.INTER_AREA); al = cv2.resize(a, (TW, TH), interpolation=cv2.INTER_AREA)
c = c / np.maximum(al[..., None], 1e-3)
m = al > .5
px = c[m].astype(np.float32)
_, lbl, cen = cv2.kmeans(px, 14, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 50, .5), 4, cv2.KMEANS_PP_CENTERS)
cen = np.clip(np.round(cen / 17) * 17, 0, 255)
o = np.zeros((TH, TW, 4), np.uint8); o[m, :3] = cen[lbl.ravel()]; o[m, 3] = 255
cv2.imwrite(out, o)
open(sys.argv[4], 'w').write('window.LOGO_ART="data:image/png;base64,' + base64.b64encode(open(out, 'rb').read()).decode() + '";')
print(TW, TH)

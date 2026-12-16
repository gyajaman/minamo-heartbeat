import sys, json, numpy as np, cv2
def detect(path):
    im = cv2.imread(path); h, w = im.shape[:2]
    b, g, r = [im[..., i].astype(np.int16) for i in range(3)]
    lum = 0.3 * r + 0.59 * g + 0.11 * b
    skin = (r > g) & (g > b) & (r - b > 15) & (r - b < 110) & (g > 0.6 * r) & (lum > 110)
    sk = cv2.morphologyEx(skin.astype(np.uint8), cv2.MORPH_OPEN, np.ones((9, 9), np.uint8))
    n, lab, st, cen = cv2.connectedComponentsWithStats(sk, 8)
    best = None
    for i in range(1, n):
        x, y, ww, hh, a = st[i]
        if a < 0.01 * w * h or y > 0.55 * h: continue
        score = a - abs(cen[i][0] - w / 2) * 50
        if best is None or score > best[0]: best = (score, i)
    m = lab == best[1]
    widths = m.sum(1); rows = np.where(widths > 0)[0]
    top = int(rows[0]); maxw = 0; chin = int(rows[-1])
    for y in rows:
        maxw = max(maxw, int(widths[y]))
        if maxw > 0.15 * w and y > top + 0.12 * h and widths[y] < 0.62 * maxw: chin = int(y); break
    mid = (top + chin) // 2
    xs = np.where(m[mid])[0]
    cx = int((xs.min() + xs.max()) / 2)
    return dict(top=top, chin=chin, cx=cx, fw=maxw, w=w, h=h)
if __name__ == '__main__':
    out = {}
    for gid in sys.argv[1:]:
        out[gid] = detect(f'/home/claude/game/art/src/{gid}/neutral.png'); print(gid, out[gid])
    json.dump(out, open('/home/claude/game/art/framing.json', 'w'))

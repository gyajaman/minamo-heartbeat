import glob, base64, os, json
bg = {}
for f in sorted(glob.glob('/home/claude/game/art/bgout/*.png')):
    lid, t = os.path.basename(f)[:-4].rsplit('_', 1)
    bg.setdefault(lid, {})[t] = 'data:image/png;base64,' + base64.b64encode(open(f, 'rb').read()).decode()
open('/home/claude/game/src/bg_art.js', 'w').write('window.BG_ART=' + json.dumps(bg) + ';')
print({k: list(v) for k, v in bg.items()})

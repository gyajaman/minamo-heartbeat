import glob, base64, os, json
art = {}
for f in sorted(glob.glob('/home/claude/game/art/out/*.png')):
    n = os.path.basename(f)[:-4]; parts = n.split('_')
    gid, expr = parts[0], parts[1]; kind = 'face' if n.endswith('_face') else 'port'
    art.setdefault(gid, {}).setdefault(kind, {})[expr] = 'data:image/png;base64,' + base64.b64encode(open(f, 'rb').read()).decode()
open('/home/claude/game/src/portrait_art.js', 'w').write('window.PORTRAIT_ART=' + json.dumps(art) + ';')
print({g: list(v['port']) for g, v in art.items()})

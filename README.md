# Minamo Heartbeat 水面ハートビート

A PC-98 style dating sim set in a cozy flooded Tokyo, 2089. You are an Otter Express water-taxi courier with one year before the Great Low Tide.

**Play:** open `index.html` in a browser. It is a single self-contained file (art, music and code included), so it also runs from GitHub Pages.

## Building

`index.html` is generated from `src/` by:

```
node tools/build.js
```

- `src/` holds the game code (`engine.js`), the story data (`data_*.js`), the FM soundtrack (`audio.js`, `ost_*.js`) and the packed art (`*_art.js`).
- `art/out` holds the converted 16-colour portraits; `art/bgout` the backgrounds and ending CGs.
- `tools/` holds the build script, the art converters (`convert.py`, `convert_bg.py`, `convert_logo.py`, `pack_bg.py`), the data validator and the Playwright test bots.

Controls: click or Enter to advance, arrows to choose, M or Tab for the menu, right-click to go back, hold Ctrl to skip.

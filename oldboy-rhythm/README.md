# HALLWAY

Black-and-white browser rhythm game. Vite, TypeScript, and Canvas 2D. No game engine.

## Local run

```bash
npm install
npm run dev
```

Play the demo beat, or drop a local mp3/wav/ogg. Dropped audio stays in the browser and is never uploaded.

## Production build

```bash
npm run build
```

Output is `dist/`. `index.html` uses relative asset paths so the folder can later sit at an itch.io HTML5 zip root.

## Layout

- `index.html`, `src/main.ts` — boot, resize, game loop, state machine
- `src/audio/analyze.ts` — decode, mono mix, onsets, BPM, energy
- `src/chart/generate.ts` — DFJK chart and fight timeline
- `src/game/` — session, DFJK timing, health, KO, and song-end victory
- `src/render/` — hallway, stick figures, camera zoom/shake, and HUD
- `src/ui/` — menu, audio drop, demo, settings, loading, and ready screens

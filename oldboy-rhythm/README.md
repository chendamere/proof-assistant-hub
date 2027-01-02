# HALLWAY

Black-and-white browser rhythm game. Vite, TypeScript, and Canvas 2D. No game engine.

Working title: **HALLWAY**.

## Local run

From this folder (`oldboy-rhythm/`):

```bash
npm install
npm run dev
```

Open the local Vite URL. Play the demo beat, or drop a local mp3, wav, or ogg. Dropped audio stays in the browser and is never uploaded.

Optional checks:

```bash
npm run check:session
npm run build
```

## Production build

```bash
npm run build
```

Vite writes `dist/` with relative asset paths (`base: './'`). `dist/index.html` loads `./assets/...` and `./favicon.svg`, so the build can be hosted at a site root or a nested path.

Preview the production files:

```bash
npm run preview
```

## itch.io HTML5 zip

Do not publish from this repo. These steps only make the zip an itch.io HTML5 upload expects.

1. From `oldboy-rhythm/`, run `npm run build`.
2. Zip the **contents** of `oldboy-rhythm/dist`, not the `dist` folder itself. `index.html` must sit at the zip root.

```bash
cd oldboy-rhythm
npm run build
cd dist
zip -r ../hallway-itch.zip .
```

3. Confirm the zip root:

```bash
unzip -l hallway-itch.zip
```

You should see `index.html`, `favicon.svg`, and `assets/`. You should not see a leading `dist/` folder.
4. On the itch.io upload form, choose **HTML** / **This file will be played in the browser**, and upload `hallway-itch.zip`. Set the viewport to a wide size (for example 1280×720) and enable fullscreen if you want.

`npm run zip` runs the same build-and-zip steps and writes `hallway-itch.zip` next to `dist/`.

## Layout

- `index.html`, `src/main.ts` — boot, resize, game loop, state machine
- `src/audio/analyze.ts` — decode, mono mix, onsets, BPM, energy
- `src/chart/generate.ts` — DFJK chart and fight timeline
- `src/game/` — session, DFJK timing, health, KO, and song-end victory
- `src/render/` — hallway, stick figures, camera zoom/shake, and HUD
- `src/ui/` — menu, audio drop, demo, settings, loading, and ready screens

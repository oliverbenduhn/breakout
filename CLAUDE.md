# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build Commands

```bash
npm install          # Install dependencies (Node.js v18+ required)
npm run build        # Concatenate + minify JS, compile LESS, copy assets to build/
npm run deploy       # Build + rsync to remote server
```

There are no tests (`npm test` exits with error). Open `build/index.html` in a browser to play/test.

## Architecture

This is a vanilla JavaScript breakout/arkanoid game using a **single global namespace** pattern — no modules, no bundler, just concatenated files.

**Build pipeline** (`build.js`): concatenates ~40 `src/` files in dependency order into `build/game.js` via Terser. The order in `build.js` is the load order — new files must be added there.

**Core objects** (all in `src/`):

| File | Role |
|------|------|
| `BreakOut.js` | Global namespace + game state (score, lives, levels, objects[], players[]) + level loader + collision loop |
| `BreakOut.Element.js` | Base class for all game entities — `update(time)`, `hitArea`, `collisionList`, `effects[]` |
| `game.js` | Entry point: PIXI renderer init, Howler sound loading, mouse/keyboard input, `requestAnimationFrame` game loop |
| `BreakOut.MenuScreen.js` | Start menu, game over screen, highscore display |

**Entity hierarchy** — all extend `BreakOut.Element`:
- `Ball` → physics, fireball mode, collision response
- `Paddle` → player-controlled, hosts active power-up icons
- `Brick` → base brick; specialized: `BrickStone`, `BrickFire`, `BrickIce`, `BrickSand`, `BrickStar`, `BrickFourStones`, `BrickDeco`, `BrickColorOrange/Red/Purple`
- `Bonus` → base pickup; subtypes: `BonusCoin`, `BonusSticky`, `BonusFire`, `BonusShoot`, `BonusFreeze`, `BonusHint`
- `Bullet`, `Explosion`, `BallTrail` — projectile, explosion, and trail effects
- `Text`, `TextScore`, `TextBonus`, `EffectPickup`, `EffectSparkles`, `Asset`, `AssetFire`, `AssetBackground` — UI/VFX

**Collision system**: Each element declares a `collisionList` of types it interacts with. `BreakOut.js` iterates `BreakOut.objects[]` each frame and routes collisions.

**Object pooling**: Effects/text objects (`Explosion`, `EffectPickup`, `EffectSparkles`, `BallTrail`, `Text*`) are reused — toggled visible/invisible rather than created/destroyed.

**Level format**: `src/assets/level*.json` — array of brick rows, each brick entry specifies type, position, and bonus drop overrides.

**Libraries** (vendored in `src/`, not npm):
- `pixi.js` — WebGL 2D renderer (v3)
- `pixi.lights.js` — dynamic lighting
- `howler.js` — audio
- `randomcolor.js`, `lib.js` — utilities

**Key settings** in `BreakOut.settings` (`BreakOut.js`):
- `singlePlayer: true` → 100% bonus drop rate (vs 5% multiplayer)
- `width: 1280, height: 720` — fixed canvas resolution
- `particles`, `lighting` — toggleable features

**Highscores**: PHP backend (`src/highscores.php` + `highscores.json`) with `localStorage` fallback in `BreakOut.MenuScreen.js`.

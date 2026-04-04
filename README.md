# Breakout - Single Player Edition

Ein klassisches Breakout/Arkanoid-Spiel, umgebaut für Single Player mit Startmenü, Game-Over-Bildschirm und Highscore-System.

![Screenshot](https://couchfriends.com/src/images/games/breakout-browser-multiplayer.png)

## Inhaltsverzeichnis

- [Steuerung](#steuerung)
- [Spielablauf](#spielablauf)
- [Leben & Punkte](#leben--punkte)
- [Steine (Bricks)](#steine-bricks)
- [Power-ups & Boni](#power-ups--boni)
- [Highscores](#highscores)
- [Installation & Build](#installation--build)
- [Technologien](#technologien)
- [Credits](#credits)
- [Lizenz](#lizenz)

---

## Steuerung

| Aktion | Eingabe |
|--------|---------|
| Paddle bewegen | Maus horizontal bewegen |
| Ball starten / abschießen | Linksklick |
| Menü navigieren | Pfeiltasten ↑↓ + Enter |
| Namen eingeben (Game Over) | Tastatur tippen + Enter |

---

## Spielablauf

1. **Startmenü** – Wähle zwischen `START` und `HIGHSCORES`
2. **Spiel beginnt** – Der Ball klebt am Paddle, Klick zum Starten
3. **Steine zerstören** – Triff alle Steine, um ins nächste Level zu kommen
4. **Power-ups einsammeln** – Fallen gelassene Boni mit dem Paddle aufsammeln
5. **Game Over** – Wenn alle Leben verbraucht sind: Name eingeben, Highscore wird gespeichert
6. **Neustart** – Nach dem Game Over einfach wieder `START` wählen

---

## Leben & Punkte

- Du startest mit **3 Leben**. Jeder verlorene Ball kostet ein Leben.
- Der Ball wird nach einem Leben-Verlust neu am Paddle platziert und klebt dort bis zum nächsten Klick.
- **Punkte** werden für jeden zerstörten Stein vergeben (Standard: 10 Punkte).
- Bonus-Münzen geben **100 Extrapunkte**.
- Im HUD unten werden **Score**, **Leben** und **Level** angezeigt.

---

## Steine (Bricks)

Das Spielfeld besteht aus verschiedenen Steintypen, die unterschiedliche Eigenschaften haben:

| Stein-Typ | Beschreibung |
|-----------|-------------|
| **Normaler Stein** (`brick.png`) | Standard-Stein, 1 Treffer, 10 Punkte |
| **Farbige Steine** (rot, orange, lila) | Dekorative Varianten, gleiches Verhalten wie normale Steine |
| **Stein (Stone)** | Robusterer Stein, braucht mehrere Treffer |
| **4-Steine-Block** | Vier Steine in einem Block, zerfällt bei Treffern |
| **Stern-Stein** (`brick-star`) | Besonderer Stein, kann Bonus fallen lassen |
| **Feuer-Stein** (`brick-fire`) | Besonderer Stein mit Feuereffekt |
| **Eis-Stein** (`brick-ice`) | Besonderer Stein, kann Freeze-Bonus droppen |
| **Sand-Stein** (`brick-sand`) | Besonderer Stein |

### Drop-Chance

Im Single-Player-Modus lässt **jeder zerstörte Stein** einen Bonus fallen (100% Drop-Chance). Im ursprünglichen Multiplayer-Modus waren es nur 5%.

---

## Power-ups & Boni

Wenn ein Stein zerstört wird, fällt ein Bonus-Item nach unten. Fange es mit dem Paddle ein, um den Effekt zu aktivieren. Die Effekte sind zeitlich begrenzt und werden unten am Paddle als Icon angezeigt. Wenn die Zeit abläuft, blinkt das Icon kurz bevor der Effekt endet.

### 🪙 Münze (BonusCoin)

- **Effekt**: Keine Statuswirkung, nur **100 Extrapunkte**
- **Erkennung**: Animierte goldene Münze (16 Frames Animation)
- **Sound**: Münz-Klingeln
- **Strategie**: Immer einsammeln – gibt kostenlose Punkte ohne Risiko

### ❄️ Freeze (BonusFreeze)

- **Effekt**: **Verlangsamt das Paddle** – die Bewegungsgeschwindigkeit wird auf 30% reduziert
- **Dauer**: 320 Frames (~5 Sekunden bei 60fps)
- **Erkennung**: Blaues Power-up mit rotierendem Kern und Partikeleffekt
- **Sound**: Negativer Pickup-Sound (Warnsignal!)
- **Strategie**: **Vermeiden!** Dies ist ein negativer Bonus. Das Paddle wird schwerfällig und du verlierst die Kontrolle über den Ball.

### 🟢 Sticky (BonusSticky)

- **Effekt**: Der Ball **klebt am Paddle fest** wenn er darauf trifft – anstatt abzuprallen. Du kannst dann gezielt in eine Richtung abschießen
- **Dauer**: 1200 Frames (~20 Sekunden bei 60fps) – der längste Bonus
- **Erkennung**: Grünes Power-up mit rotierendem Kern und Partikeleffekt
- **Sound**: Normaler Pickup-Sound
- **Strategie**: **Sehr nützlich!** Gibt dir volle Kontrolle über den Ball. Besonders hilfreich bei schwierigen Situationen oder um gezielt bestimmte Steine zu treffen. Der Ball bleibt so lange kleben, bis du klickst oder der Effekt abläuft.

### 🔥 Fire (BonusFire)

- **Effekt**: Der Ball wird zum **Feuerball** – er **zerstört Steine ohne abzuprallen**. Der Ball fliegt einfach durch die Steine hindurch und zerstört sie alle auf seinem Weg
- **Dauer**: 400 Frames (~6-7 Sekunden bei 60fps)
- **Erkennung**: Rotes Power-up mit rotierendem Kern und Partikeleffekt. Der Feuerball hinterlässt rote Funkenspuren
- **Sound**: Normaler Pickup-Sound
- **Strategie**: **Extrem mächtig!** Der Feuerball prallt nicht von Steinen ab, sondern fliegt geradeaus durch alles hindurch. Perfekt um schnell viele Steine zu zerstören. Achte aber darauf, dass du den Ball nicht verlierst – er kann schwerer zu kontrollieren sein.

### ⚡ Shoot (BonusShoot)

- **Effekt**: Ermöglicht das **Abschießen von Projektilen** – bei Klick fliegen zusätzlich Kugeln vom Paddle nach oben, die Steine treffen
- **Dauer**: 320 Frames (~5 Sekunden bei 60fps)
- **Erkennung**: Gelbes Power-up mit rotierendem Kern und Partikeleffekt
- **Sound**: Normaler Pickup-Sound
- **Strategie**: **Sehr hilfreich!** Die Projektile fliegen gerade nach oben und zerstören Steine auf ihrem Weg. Du kannst den Ball normal spielen und gleichzeitig mit Klicks Steine von unten beschießen. Besonders effektiv in Kombination mit Sticky.

### Effekt-Übersicht

| Bonus | Farbe | Dauer | Positiv/Negativ |
|-------|-------|-------|-----------------|
| Münze | Gold | Sofort | ✅ Positiv (Punkte) |
| Freeze | Blau | ~5 Sek | ❌ Negativ (langsameres Paddle) |
| Sticky | Grün | ~20 Sek | ✅ Positiv (Ball-Kontrolle) |
| Fire | Rot | ~6 Sek | ✅ Positiv (Steine durchdringen) |
| Shoot | Gelb | ~5 Sek | ✅ Positiv (Projektile) |

### Wichtige Hinweise zu den Effekten

- **Effekte stapeln sich**: Wenn du denselben Bonus mehrfach einsammelst, wird die Dauer verlängert
- **Mehrfache Effekte**: Du kannst gleichzeitig mehrere verschiedene Effekte aktiv haben (z.B. Fire + Shoot)
- **Sticky + Feuerball**: Wenn du Sticky aktiv hast und der Ball klebt, wird er beim Abschießen NICHT zum Feuerball – erst beim nächsten Aufprall auf einen Stein
- **Freeze ist tückisch**: Das verlangsamte Paddle macht es schwer, den Ball zu kontrollieren. Versuche, den Freeze-Bonus nicht einzusammeln!

---

## Highscores

### So funktioniert's

1. Nach Game Over wirst du aufgefordert, deinen Namen einzugeben
2. Tippe deinen Namen (max. 15 Zeichen) und drücke Enter
3. Dein Score wird gespeichert und du siehst die Top 10

### Speicherung

- **Primär**: Server-seitig via PHP (`highscores.php` → `highscores.json`)
- **Fallback**: Wenn der PHP-Server nicht erreichbar ist, werden die Highscores lokal im Browser (`localStorage`) gespeichert
- Die Top 10 werden nach Score sortiert angezeigt

### Highscore-Menü

Im Startmenü kannst du jederzeit die aktuellen Highscores ansehen, ohne zu spielen.

---

## Installation & Build

### Voraussetzungen

- Node.js (empfohlen: v18+)
- npm

### Setup

```bash
npm install
```

### Build

```bash
npm run build
```

Erzeugt den fertigen Build im `build/`-Verzeichnis:
- `build/game.js` – Minifiziertes, zusammengefasstes JavaScript
- `build/index.html` – Einstiegspunkt
- `build/assets/` – Alle Spiel-Assets (Bilder, Sounds, Level)
- `build/highscores.php` – PHP-Skript für Server-seitige Highscores
- `build/highscores.json` – Highscore-Datenspeicher

### Deploy

```bash
npm run deploy
```

Buildet das Spiel und synchronisiert es per rsync auf den Server.

### Projektstruktur

```
src/                     # Quellcode
├── BreakOut.js          # Hauptspiel-Logik, State Management
├── BreakOut.Element.js  # Basisklasse für alle Spielobjekte
├── BreakOut.Ball.js     # Ball-Logik, Kollision, Effekte
├── BreakOut.Paddle.js   # Paddle-Logik, Effekte
├── BreakOut.Brick.js    # Basis-Stein, Bonus-Drop
├── BreakOut.Brick*.js   # Verschiedene Stein-Typen
├── BreakOut.Bonus.js    # Basis-Bonus-Item
├── BreakOut.Bonus*.js   # Spezifische Boni (Coin, Freeze, ...)
├── BreakOut.MenuScreen.js  # Startmenü & Game Over
├── game.js              # Initialisierung, Input, Game Loop
├── assets/              # Bilder, Sounds, Level-Dateien
└── index.html           # HTML-Einstiegspunkt
build/                   # Kompiliertes Spiel (Deploy-Ready)
```

---

## Technologien

- [Pixi.js](https://pixijs.com) – 2D WebGL Renderer
- [Pixi.lights](https://github.com/pixijs/pixi-lights) – Dynamische Beleuchtung
- [Howler.js](https://howlerjs.com) – Audio-Bibliothek
- [Terser](https://terser.org) – JavaScript Minifizierung

---

## Credits

- [Opengameart](http://www.opengameart.org) – Ideen und Ressourcen
- [Kenney Vleugels](http://www.kenney.nl) – Sound Effects
- [Prop](https://prop.me/) – Hintergrundmusik "Basic Pleasure"
- [Mathieu de Ruiter / Couchfriends](https://couchfriends.com) – Original Multiplayer-Version

---

## Lizenz

MIT

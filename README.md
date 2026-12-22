<div align="center">

<img src="assets/logo.png" alt="FemmeSoule Pet" width="128" />

# FemmeSoule Pet

<h3>Custom FemmeSoule desktop companion &amp; native Google Antigravity sidebar pet with live agent reactions, quota &amp; context rings, focus timer, and EN / RU auto-locale</h3>

**FemmeSoule Character** · **Native Sidebar** · **Floating Desktop Pet** · **Antigravity UI Theme (Dark &amp; Light)** · **Quota, CTX &amp; Timer Rings** · **EN / RU Auto-Locale**

🇺🇸 **English** · 🇷🇺 [Русский](README.ru.md)

![Node.js](https://img.shields.io/badge/Node.js-22.12%2B-339933?style=flat-square&logo=node.js&logoColor=white)
![Electron](https://img.shields.io/badge/Electron-45-47848F?style=flat-square&logo=electron&logoColor=white)
![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-5B8DEF?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-F472B6?style=flat-square)

[Highlights](#highlights) · [Showcase](#showcase--screenshots) · [Themes](#themes) · [Quick Start](#quick-start) · [Architecture](#architecture)

</div>

---

<table>
<tr>
<td>

**FemmeSoule Pet** is a custom-character companion plugin for **Google Antigravity**, built on top of [OrangeOrcaDraws/gemini-chan-antigravity-pet](https://github.com/OrangeOrcaDraws/gemini-chan-antigravity-pet). It brings **FemmeSoule** into both the native Antigravity sidebar and a transparent, always-on-top **Electron desktop overlay** that reacts to your agent's live hooks, shows 5-hour &amp; weekly model quotas, breaks down context window (CTX) usage, estimates API-equivalent spend, and automatically adapts between **English** and **Russian** based on your system locale.

</td>
</tr>
</table>

## Stack

| Layer | Technology | Role | Details |
| :--- | :--- | :--- | :--- |
| **Plugin &amp; Hooks** | Node.js 22+ ESM | Antigravity hook bridge &amp; sidecar | Zero-dependency runtime (`hooks.json`, `plugin.json`) |
| **Sidebar UI** | HTML / CSS / Vanilla JS | Native Antigravity sidecar panel | FemmeSoule stage, CTX card, API value card, quota meters |
| **Desktop Overlay** | Electron 45 | Floating transparent desktop pet | Click-through hit-testing, draggable pet &amp; detached rings |
| **Localization** | Built-in EN / RU i18n | Automatic OS &amp; browser locale detection | `Auto (System)` · `English` · `Русский` persisted in config |

## Highlights

- **FemmeSoule Character &amp; Live Reactions** — Animated WebM poses (`idle`, `dangling`, `done`) with PNG frame fallbacks, headpats, drag-to-grab dangling physics, interactive toys (feather wand &amp; yarn ball), custom gothic-neon stage frame &amp; speech/thought/love bubbles, and English &amp; Russian quotes.
- **Bundled FemmeSoule UI Theme (`femmesoule-theme/`)** — Gothic obsidian-plum, sakura-rose, and silver **Dark &amp; Light** theme pair for Google Antigravity with animated SVG Home wallpapers and calm Chat surfaces. Installed automatically alongside the pet plugin.
- **Native Sidebar + Floating Desktop Pet** — Lives inside the Google Antigravity sidebar and optionally spawns a transparent, always-on-top desktop overlay with independent element positioning and 5 size presets (`60%` to `140%`).
- **Quota, Context (CTX) &amp; Timer Rings** — Docked or detached circular widgets on the desktop for 5h/weekly model quotas (Gemini and Claude/GPT), live context fill &amp; cache-hit rate, and a built-in focus countdown timer with audio cue.
- **API-Equivalent Value Tracker** — Estimates conversation and billing-cycle API list-price value plus prompt-cache savings from local recorded token transcripts.
- **Automatic EN / RU Language Detection** — Detects your OS/browser locale on startup (`ru*` → Russian, Europe &amp; rest of the world → English) with an `Auto (System)` / `English` / `Русский` switcher in Settings and the desktop context menu.
- **Unified Local Configuration** — Sidebar and desktop pet share a single atomic config file (`~/.antigravity-femmesoule-pet/unified-config.json`) with file locking and live cross-process sync.

## Showcase &amp; Screenshots

### Video Showcase

<p align="center">
  <a href="docs/images/FemmeSoule-Pet-Showcase-v2.mp4">
    <img src="docs/images/femmesoule-showcase.webp" width="860" alt="FemmeSoule Pet animated showcase — click for full 1080p MP4 with audio" />
  </a>
  <br />
  <sub>
    ▶ <a href="docs/images/FemmeSoule-Pet-Showcase-v2.mp4"><b>Watch / Download full 1080p MP4 with audio (40s)</b></a> — live sidebar, gothic-neon bubbles, floating Desktop Pet, rings &amp; FemmeSoule theme
  </sub>
</p>

### Desktop Pet &amp; FemmeSoule Theme

<p align="center">
  <img src="docs/images/femmesoule-desktop.jpg" width="860" alt="FemmeSoule floating Desktop Pet with Timer, CTX, and Quota rings over the FemmeSoule gothic-archway wallpaper" />
  <br />
  <sub><b>Floating Desktop Pet</b> with detached Timer, Context (CTX), and Quota rings over the bundled <code>femmesoule-dark</code> theme wallpaper</sub>
</p>

### Native Sidebar

<table>
<tr>
<td align="center" width="260">
  <img src="docs/images/femmesoule-sidebar.jpg" width="230" alt="FemmeSoule Pet native Antigravity sidebar with gothic-neon horned frame, Context card, API-equivalent value, and Model Quotas" />
</td>
<td valign="middle">

**Everything in one native Antigravity panel:**

- **Gothic-Neon Companion Stage** — Custom pink-to-violet horned frame with lace crest &amp; sparkles, live animations, interactive headpats, and pill status badge (`Auto · Idle`).
- **Context Window (CTX) Card** — Real-time fill percentage, token counts, last-call cache hit rate, free headroom, and color-coded breakdown (messages, replies, tool calls, system/extensions).
- **API-Equivalent Value Card** — Switchable `Auto` / `Gemini` / `Claude/GPT` spend estimate for both the current conversation and billing cycle, plus prompt-cache savings.
- **Model Quotas** — Weekly and 5-hour limits with reset countdowns, pace indicator, and one-click ring binding.

</td>
</tr>
</table>

## Themes

### Antigravity UI Theme (`femmesoule-theme/`)

This repository also bundles the matching **FemmeSoule Theme** plugin for Google Antigravity (`femmesoule-dark` and `femmesoule-light`), featuring gothic obsidian-plum, sakura-rose, and silver palettes plus illustrated animated SVG wallpapers for Home and Chat views. The installer copies it to `~/.gemini/config/plugins/femmesoule-theme` automatically (pass `--no-theme` to skip it).

### Sidebar Color Palettes

Choose a sidebar color palette in **Settings → Sidebar → Color Theme**:

| Theme | Mode | Description |
| :--- | :--- | :--- |
| **Auto · Follow Theme** | Automatic | Matches the active Google Antigravity host palette |
| **Google** | Built-in | Clean Google blue &amp; surface accents |
| **Native** | Built-in | Minimal system-blended UI surfaces |
| **Aurora** | Built-in | Cool teal &amp; violet atmospheric glow |
| **Sakura** | Built-in | Soft pink &amp; warm blossom accents |
| **Carbon (06 C)** | Element | Deep charcoal high-contrast theme |
| **Neon (10 Ne)** | Element | Vivid neon highlights on dark surfaces |
| **Helium (02 He)** | Element | Light airy pastel accents |

## Quick Start

### 1. Install into Google Antigravity

Requires **Node.js 22.12+**.

**Windows (PowerShell):**
```powershell
git clone https://github.com/beerluvvv/femmesoule-antigravity-pet.git
cd femmesoule-antigravity-pet
.\scripts\install.ps1
```

**macOS / Linux:**
```bash
git clone https://github.com/beerluvvv/femmesoule-antigravity-pet.git
cd femmesoule-antigravity-pet
./scripts/install.sh
```

This installs both **`femmesoule-pet`** and **`femmesoule-theme`** into `~/.gemini/config/plugins/`. Pass `--no-theme` if you only want the pet plugin. After restarting Antigravity, select **FemmeSoule** in your Antigravity theme settings.

### 2. Enable the Floating Desktop Pet

Install Electron dependencies inside `desktop/` and launch:

```bash
cd desktop
npm install
cd ..
npm run desktop
```

Or click **Desktop Pet** directly from the Antigravity sidebar once `desktop/node_modules` is installed.

### 3. Run Tests

```bash
node --test tests/i18n-auto.test.mjs
```

### Config &amp; Runtime Data

All local preferences, hook states, and desktop positions are stored in:

- **Windows:** `%USERPROFILE%\.antigravity-femmesoule-pet\unified-config.json`
- **macOS / Linux:** `~/.antigravity-femmesoule-pet/unified-config.json`

## Architecture

```text
femmesoule-antigravity-pet/
├── assets/
│   ├── logo.png                    # Plugin logo
│   ├── characters/femmesoule/      # FemmeSoule sprites, WebM poses & EN/RU quotes
│   ├── sounds/                     # Timer completion audio cue
│   └── ...                         # Upstream base assets & fallback media
├── desktop/
│   ├── main.mjs                    # Electron main process, tray/context menus & IPC
│   ├── renderer.js                 # Transparent overlay renderer, rings & timer HUD
│   ├── index.html & styles.css     # Desktop overlay markup & styling
│   ├── hit-test.mjs & layout.mjs   # Per-pixel hit testing & multi-monitor positioning
│   ├── toy-renderer.mjs            # Interactive feather wand & yarn ball physics
│   └── adapters/antigravity.mjs    # Antigravity state & quote adapter
├── docs/images/                    # README showcase video & screenshots
│   ├── femmesoule-showcase.webp    # Inline animated preview of the 40s demo
│   ├── FemmeSoule-Pet-Showcase-v2.mp4 # Full 1080p showcase video with audio
│   ├── femmesoule-desktop.jpg      # Desktop Pet & rings over theme wallpaper
│   └── femmesoule-sidebar.jpg      # Native Antigravity sidebar screenshot
├── femmesoule-theme/               # Bundled Antigravity UI theme (Dark & Light)
│   ├── plugin.json                 # Theme plugin manifest
│   ├── themes/                     # femmesoule-dark.json & femmesoule-light.json
│   └── assets/                     # Animated SVG Home/Chat wallpapers & logo
├── sidecars/gemini_chan/
│   ├── main.mjs                    # Antigravity SidecarApp backend
│   ├── app.js & index.html         # Sidebar UI, CTX card, API value & Settings dialog
│   ├── i18n.mjs                    # EN/RU translations & automatic locale detection
│   ├── context.mjs & quota*.mjs    # Local context & model quota trackers
│   └── actions.json & quotes.json  # Action catalog & speech bubbles
├── scripts/
│   ├── install.mjs                 # Cross-platform plugin installer (.ps1 / .sh)
│   ├── runtime-paths.mjs           # Atomic unified config store & file locking
│   ├── hook-bridge.mjs             # Antigravity lifecycle hook bridge
│   ├── api-value.mjs               # API-equivalent cost & cache savings calculator
│   └── character-registry.mjs      # Character definitions & action fallbacks
├── tests/                          # Automated Node.js test suites
├── hooks.json                      # Antigravity hook declarations
└── plugin.json                     # Antigravity plugin manifest
```

## License &amp; Credits

Licensed under the [MIT License](LICENSE).

> Based on the original **[gemini-chan-antigravity-pet](https://github.com/OrangeOrcaDraws/gemini-chan-antigravity-pet)** plugin by **OrangeOrcaDraws** ([@OrangeOrcaDraws on X](https://x.com/OrangeOrcaDraws)). Original Gemini-chan illustrations in `assets/` remain under OrangeOrcaDraws's non-commercial attribution terms as detailed in [LICENSE](LICENSE).

---

*P.S. Yes, I know the tail differs from the original, but I think she looks way cuter with it.*

*P.P.S. Later on, once I finish polishing the plugin, I plan to release a standalone desktop app featuring this cute girl 😊*

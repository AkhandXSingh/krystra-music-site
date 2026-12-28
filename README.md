# Krystra Music Website

Official showcase and download hub for **Krystra Music** (`v1.1 Private Beta`) on Android.

## Highlights

- **Signature Obsidian-Plum & Sakura Pink Design** — Original layout, orbital audio canvas, Liquid Glass surfaces, and interactive wordmark footer.
- **Interactive Sound Studio** — Built with the Web Audio API (zero copyrighted external audio files):
  - Draggable **8D Audio Orbital Radar** with real stereo panning, rear-field roll-off, rotation speed (`Hz`), spatial depth, and procedural room reverb (`Studio`, `Medium Room`, `Concert Hall`).
  - Live **7-Band Equalizer** (`60 Hz` – `14 kHz`) with real `BiquadFilterNode` curve, presets, and L/R stereo balance.
- **Appearance & Offline Font Lab** — Switch live accent moods across the page, toggle Liquid Glass vs Performance Mode, and preview Krystra’s 6 offline fonts inside a live Lyric Card / Vertical Story previewer.
- **Categorized Capabilities Grid** — Filter 36 features, including twelve additions in v1.1, across Playback, Sound & Audio, Library & Offline, and Lyrics & Design.
- **Screen Tour & Lightbox** — 27 Android screenshots, including twelve v1.1 screens, with category filtering and keyboard-accessible lightbox.
- **Smart APK Selector & SHA-256 Verifier** — Architecture comparison (`Universal`, `arm64-v8a`, `armeabi-v7a`, `x86_64`) with one-click digest copy and `sha256sum` / PowerShell verification commands.
- **Dedicated `/changelog` Route** — Searchable release notes covering v1.0 and v1.1, with installation instructions for existing v1.1 users and backups for v1.0.

## Local Development

```bash
npm install
npm run dev
npm run build
```

## Notes

- Krystra Music app APKs are currently hosted in the private [`AkhandXSingh/KrystraMusic`](https://github.com/AkhandXSingh/KrystraMusic) repository. Users need repository access (or a read-only fine-grained token in **Settings → Update**) to download builds.
- Krystra Music is independent of Google and YouTube.

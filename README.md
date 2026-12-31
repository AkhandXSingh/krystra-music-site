# Krystra Music Website

Official showcase and download hub for **Krystra Music** (`V1.1-First release`) on Android.

## Highlights

- **Cyberpunk interface** — Compare Default and Cyberpunk in the Android screen tour. The app saves this choice independently of its colors, font and icon style.

- **Krystra Violet theme** — The transparent Krystra Music wordmark appears in the header, lyric preview and footer. Krystra Violet is the default accent. Pink, Rose Pulse, Glass Cyan and Warm Vinyl are available in Customize.
- **Interactive Sound Studio** — Built with the Web Audio API (zero copyrighted external audio files):
  - Draggable **8D Audio Orbital Radar** with real stereo panning, rear-field roll-off, rotation speed (`Hz`), spatial depth, and procedural room reverb (`Studio`, `Medium Room`, `Concert Hall`).
  - Live **7-Band Equalizer** (`60 Hz` – `14 kHz`) with real `BiquadFilterNode` curve, presets, and L/R stereo balance.
- **Appearance & Offline Font Lab** — Switch live accent moods across the page, switch between Liquid Glass and solid surfaces, and preview Krystra’s 7 offline fonts inside a live Lyric Card / Vertical Story previewer.
- **Categorized Capabilities Grid** — Filter 41 features, including 17 additions in v1.1, across Playback, Sound & Audio, Library & Offline, and Lyrics & Design.
- **Screen Tour & Lightbox** — 157 Android 17 screenshots, including 26 from build 57, with search, category filtering and keyboard-accessible lightbox.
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

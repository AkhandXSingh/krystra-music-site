export interface ApkBuild {
  id: 'universal' | 'arm64' | 'armv7' | 'x86_64';
  label: string;
  arch: string;
  size: string;
  fileName: string;
  bestFor: string;
  recommended?: boolean;
  sha256: string;
  downloadUrl: string;
}

export interface AccentMood {
  id: string;
  name: string;
  accent: string;
  hot: string;
  description: string;
}

export interface AppFontPreview {
  id: string;
  name: string;
  description: string;
  cssFamily: string;
  fontStyle?: 'normal' | 'italic';
  fontWeight?: number;
}

export interface FeatureItem {
  title: string;
  newInV11?: boolean;
  description: string;
  category: 'Playback' | 'Sound & Audio' | 'Library & Offline' | 'Lyrics & Design';
  iconName:
    | 'music'
    | 'wifi'
    | 'sliders'
    | 'waves'
    | 'disc'
    | 'volume'
    | 'clock'
    | 'radio'
    | 'folder'
    | 'list'
    | 'download'
    | 'server'
    | 'shield'
    | 'sparkles'
    | 'type'
    | 'share'
    | 'palette'
    | 'zap'
    | 'history'
    | 'bluetooth'
    | 'fileCheck'
    | 'gauge'
    | 'eye'
    | 'smartphone';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  alt: string;
}

export interface ChangelogRelease {
  version: string;
  tag: string;
  date: string;
  headline: string;
  isLatest?: boolean;
  groups: {
    heading: string;
    items: string[];
  }[];
}

const releaseAssets = 'https://github.com/AkhandXSingh/KrystraMusic/releases/download/v1.1/';

export const KRYSTRA_META = {
  name: 'Krystra Music',
  version: 'V1.1-First release',
  tag: 'v1.1',
  releaseDate: 'January 1, 2027',
  minAndroid: 'Android 8.0+',
  license: 'GPL-3.0',
  developer: 'Akhand Pratap Singh',
  developerUrl: 'https://github.com/AkhandXSingh',
  repoUrl: 'https://github.com/AkhandXSingh/KrystraMusic',
  releaseUrl: 'https://github.com/AkhandXSingh/KrystraMusic/releases/tag/v1.1',
  issuesUrl: 'https://github.com/AkhandXSingh/KrystraMusic/issues',
  checksumsUrl: releaseAssets + 'SHA256SUMS.txt',
  offlineGalleryUrl: releaseAssets + 'Krystra-Music-V1.1-First-release-Gallery.zip',
  galleryUrl: 'https://github.com/AkhandXSingh/KrystraMusic/blob/main/docs/GALLERY.md',
  changelogUrl: 'https://github.com/AkhandXSingh/KrystraMusic/blob/main/CHANGELOG.md',
  siteRepoUrl: 'https://github.com/AkhandXSingh/krystra-music-site',
  isPrivateRelease: true,
};

export const APK_BUILDS: ApkBuild[] = [
  {
    id: 'universal',
    label: 'Universal',
    arch: 'All ABIs',
    size: '75.8 MB',
    fileName: 'Krystra-Music-V1.1-First-release-universal.apk',
    bestFor: 'Works on every supported Android 8.0+ phone, tablet, or emulator. Pick this if unsure.',
    recommended: true,
    sha256: '944dd5c2258d04743fc4283581eb628fc7e3be95ead131f0282f5ffe7104c3c9',
    downloadUrl: releaseAssets + 'Krystra-Music-V1.1-First-release-universal.apk',
  },
  {
    id: 'arm64',
    label: 'arm64-v8a',
    arch: '64-bit ARM',
    size: '38.4 MB',
    fileName: 'Krystra-Music-V1.1-First-release_arm64-v8a.apk',
    bestFor: 'Best size-to-speed pick for modern Android phones and tablets made in the last 7 years.',
    sha256: 'b14d8e83831a28dbff127a3b38359d944ce28f436a979a6086b599598cc65f37',
    downloadUrl: releaseAssets + 'Krystra-Music-V1.1-First-release_arm64-v8a.apk',
  },
  {
    id: 'armv7',
    label: 'armeabi-v7a',
    arch: '32-bit ARM',
    size: '32.2 MB',
    fileName: 'Krystra-Music-V1.1-First-release_armeabi-v7a.apk',
    bestFor: 'Smallest download tailored for older 32-bit ARM Android phones and lightweight hardware.',
    sha256: 'b9b99422fa997152b39ecf1e0b200ce7c1f38d29717a55dd323911ce094a82bd',
    downloadUrl: releaseAssets + 'Krystra-Music-V1.1-First-release_armeabi-v7a.apk',
  },
  {
    id: 'x86_64',
    label: 'x86_64',
    arch: '64-bit Intel/AMD',
    size: '40.7 MB',
    fileName: 'Krystra-Music-V1.1-First-release_x86_64.apk',
    bestFor: 'Built for Android emulators, Chromebooks, and Intel/AMD-based Android tablets.',
    sha256: 'a0891399431e791dd76c71d0a803aebaa0109b4f1db677d2867129d6c75a379c',
    downloadUrl: releaseAssets + 'Krystra-Music-V1.1-First-release_x86_64.apk',
  },
];

export const ACCENT_MOODS: AccentMood[] = [
  {
    id: 'violet',
    name: 'Krystra Violet',
    accent: '#c09bff',
    hot: '#8f5dff',
    description: 'The signature Krystra glow',
  },
  {
    id: 'sakura',
    name: 'Pink',
    accent: '#ff85bd',
    hot: '#ff2e93',
    description: 'Soft pink with a bright rose highlight',
  },
  {
    id: 'rose',
    name: 'Rose Pulse',
    accent: '#ff5ea8',
    hot: '#ff1f6d',
    description: 'High-energy neon magenta',
  },
  {
    id: 'cyan',
    name: 'Glass Cyan',
    accent: '#76dcff',
    hot: '#2cb5f6',
    description: 'Cool liquid-glass sheen',
  },
  {
    id: 'amber',
    name: 'Warm Vinyl',
    accent: '#ffbd75',
    hot: '#ff8743',
    description: 'Soft analog dusk light',
  },
];

export const APP_FONTS: AppFontPreview[] = [
  {
    id: 'default',
    name: 'Default',
    description: 'Balanced weights',
    cssFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
    fontWeight: 600,
  },
  {
    id: 'lucida',
    name: 'Lucida Handwriting',
    description: 'Slanted handwriting',
    cssFamily: '"Dancing Script", "Lucida Handwriting", cursive',
    fontWeight: 700,
  },
  {
    id: 'segoe',
    name: 'Segoe Script',
    description: 'Flowing script',
    cssFamily: '"Dancing Script", "Segoe Script", cursive',
    fontStyle: 'italic',
    fontWeight: 500,
  },
  {
    id: 'nunito',
    name: 'Nunito',
    description: 'Soft rounded sans',
    cssFamily: '"Nunito", system-ui, sans-serif',
    fontWeight: 700,
  },
  {
    id: 'comfortaa',
    name: 'Comfortaa',
    description: 'Rounded geometric',
    cssFamily: '"Comfortaa", system-ui, sans-serif',
    fontWeight: 700,
  },
  {
    id: 'bellota',
    name: 'Bellota',
    description: 'Rounded lettering',
    cssFamily: '"Bellota", sans-serif',
    fontWeight: 700,
  },
  {
    id: 'sacramento',
    name: 'Sacramento',
    description: 'Connected cursive',
    cssFamily: '"Sacramento", cursive',
    fontWeight: 400,
  },
];

export const EQ_BANDS = [
  { freq: 60, label: '60', unit: 'Hz' },
  { freq: 150, label: '150', unit: 'Hz' },
  { freq: 400, label: '400', unit: 'Hz' },
  { freq: 1000, label: '1k', unit: 'Hz' },
  { freq: 2500, label: '2.5k', unit: 'Hz' },
  { freq: 6000, label: '6k', unit: 'Hz' },
  { freq: 14000, label: '14k', unit: 'Hz' },
];

export const EQ_PRESETS: Record<string, number[]> = {
  Electronic: [5, 3, -1, 0, 1, 3, 4],
  Flat: [0, 0, 0, 0, 0, 0, 0],
  'Bass Boost': [7, 5, 2, 0, -1, 0, 1],
  Vocal: [-2, -1, 2, 5, 4, 1, -1],
  'Late Night': [3, 2, 0, -1, -2, -2, -3],
};

export const MARQUEE_ITEMS = [
  'Cyberpunk Interface',
  '8D Spatial Audio',
  '7-Band Equalizer',
  'Liquid Glass UI',
  'Synced Lyrics',
  'Local Music',
  'YouTube Music',
  'WebDAV & SMB',
  'USB DAC Output',
  'Room Reverb',
  'Spotify Playlist Import',
  'Lyric Cards & Stories',
  'SHA-256 Verified Updates',
  'Offline Fonts',
  'Speed & Pitch Control',
  'Replay History',
  'Cast & Bluetooth',
  'Zero Ads',
  'GPL-3.0 Open Source',
];

export const FEATURES: FeatureItem[] = [
  {
    title: 'Cyberpunk interface',
    description: 'Choose Cyberpunk in Settings → Appearance for neon controls, angled panels and a grid behind the player. Switch back to Default without losing your colors or font.',
    category: 'Lyrics & Design',
    iconName: 'sparkles',
    newInV11: true,
  },
  {
    title: 'Home Screen Widgets',
    description: 'Add Curve, Lyrics, Orbit or Matrix from Settings → Miscellaneous → Widgets. Control playback from the Android home screen.',
    category: 'Lyrics & Design',
    iconName: 'music',
    newInV11: true,
  },
  {
    "title": "Illustrated Settings",
    "description": "Open Playback, Sources or Appearance from illustrated tiles. Find any option by name, even when larger text changes the layout.",
    "category": "Lyrics & Design",
    "iconName": "sliders",
    "newInV11": true
  },
  {
    "title": "Icon style",
    "description": "Try Prism, Cupertino, Facet, Dots or Classic. Preview each weight and fill, choose a corner style, or swap hearts for stars.",
    "category": "Lyrics & Design",
    "iconName": "sparkles",
    "newInV11": true
  },
  {
    "title": "Your lights",
    "description": "Follow the album cover, choose a palette or mix two to seven colors of your own. Try Smooth or Bands on progress bars, tabs and switches.",
    "category": "Lyrics & Design",
    "iconName": "palette",
    "newInV11": true
  },
  {
    "title": "Lock Screen Player",
    "description": "Choose a large or compact clock, follow lyrics and control playback over the Android lock screen.",
    "category": "Playback",
    "iconName": "clock",
    "newInV11": true
  },
  {
    "title": "Smart Track Buffering",
    "description": "Keep a temporary copy as a track plays, including DASH streams. Enable it in Playback when you have data and storage to spare.",
    "category": "Playback",
    "iconName": "wifi",
    "newInV11": true
  },
  {
    "title": "Automix",
    "description": "Ten transition styles use tempo, key, vocals and phrase boundaries to mix tracks in the final quarter of each song.",
    "category": "Sound & Audio",
    "iconName": "waves",
    "newInV11": true
  },
  {
    "title": "Karaoke",
    "description": "Adjust just the vocals on less powerful devices. Faster devices can also control drums, bass and other instruments.",
    "category": "Sound & Audio",
    "iconName": "sliders",
    "newInV11": true
  },
  {
    "title": "Library Search",
    "description": "Search your albums and playlists, check the item count and switch between list and grid views.",
    "category": "Library & Offline",
    "iconName": "list",
    "newInV11": true
  },
  {
    "title": "Full-Screen Artwork",
    "description": "Fill the landscape player with cover art and see the mesh background follow animated covers.",
    "category": "Lyrics & Design",
    "iconName": "palette",
    "newInV11": true
  },
  {
    title: 'Tidal Hi-Fi & Hi-Res Lossless',
    description: 'Choose Tidal Hi-Fi or Krystra Music Hi-Res Lossless under Sources. Available quality depends on the community server and the track.',
    category: 'Playback',
    iconName: 'waves',
    newInV11: true,
  },
  {
    title: 'JamesDSP',
    description: 'Shape the sound with parametric EQ, convolution and crossfeed. Save presets for different listening devices.',
    category: 'Sound & Audio',
    iconName: 'sliders',
    newInV11: true,
  },
  {
    title: 'Your Privacy',
    description: 'Pause listening or search history without clearing earlier activity. Block screenshots and screen recordings of the app.',
    category: 'Library & Offline',
    iconName: 'shield',
    newInV11: true,
  },
  {
    title: 'TIDAL Library',
    description: 'Open Sources → Tidal Hi-Fi to sign in, set a public client ID and browse playlists or liked tracks.',
    category: 'Library & Offline',
    iconName: 'list',
    newInV11: true,
  },
  {
    title: 'Rust Audio Engine',
    description: 'Process playback audio in Rust. Krystra switches to Kotlin automatically when the native engine is unavailable.',
    category: 'Sound & Audio',
    iconName: 'gauge',
    newInV11: true,
  },
  {
    title: 'Glass & Motion',
    description: 'Adjust Liquid Glass intensity, turn like animations on or off and preview back gestures on supported Android 14+ devices.',
    category: 'Lyrics & Design',
    iconName: 'sparkles',
    newInV11: true,
  },
  // Playback (6)
  {
    title: 'Stream & Local Together',
    description: 'Search YouTube Music or open files on your phone with zero sign-in required for local play.',
    category: 'Playback',
    iconName: 'music',
  },
  {
    title: 'Split Network Quality',
    description: 'Set different streaming quality tiers for Wi-Fi and mobile data so you never blow your plan.',
    category: 'Playback',
    iconName: 'wifi',
  },
  {
    title: 'Crossfade & Silence Skip',
    description: 'Blend transitions smoothly, normalize loudness across tracks, and skip quiet intros or tails.',
    category: 'Playback',
    iconName: 'waves',
  },
  {
    title: 'USB DAC & Precision Output',
    description: 'Choose output precision or pass audio directly to a compatible USB DAC for pure playback.',
    category: 'Playback',
    iconName: 'disc',
  },
  {
    title: 'Speed, Pitch & Slowed + Reverb',
    description: 'Independent tempo and pitch controls with lockable pitch and presets like Slowed and Nightcore.',
    category: 'Playback',
    iconName: 'gauge',
  },
  {
    title: 'Cast & Bluetooth Ready',
    description: 'Hand playback off smoothly to Cast targets and Bluetooth headsets without extra bloat.',
    category: 'Playback',
    iconName: 'bluetooth',
  },

  // Sound & Audio (6)
  {
    title: '8D Audio Rotation',
    description: 'Orbit tracks around your headphones with tunable rotation speed (Hz), depth, and Chill/Balanced/Extreme presets.',
    category: 'Sound & Audio',
    iconName: 'radio',
  },
  {
    title: 'Seven-Band Equalizer',
    description: 'Sculpt 60 Hz through 14 kHz with Dynamic or Manual mode, ready presets, and one-tap reset.',
    category: 'Sound & Audio',
    iconName: 'sliders',
  },
  {
    title: 'Acoustic Room Reverb',
    description: 'Simulate Room, Studio, Bathroom, Plate, or Concert spaces with mix, size, and damping sliders.',
    category: 'Sound & Audio',
    iconName: 'waves',
  },
  {
    title: 'Left / Right Balance',
    description: 'Shift stereo focus gently toward either ear with fine precision right below the EQ curve.',
    category: 'Sound & Audio',
    iconName: 'volume',
  },
  {
    title: 'Safe Volume Limit',
    description: 'Protect your ears on long sessions with a built-in ceiling control inside Sound Effects.',
    category: 'Sound & Audio',
    iconName: 'shield',
  },
  {
    title: 'System EQ Friendly',
    description: 'Shape sound inside Krystra first, or pair with your Android device equalizer when desired.',
    category: 'Sound & Audio',
    iconName: 'zap',
  },

  // Library & Offline (6)
  {
    title: 'Local Folder Browser',
    description: 'Filter your device library by songs, artists, albums, playlists, or exact folders in list or grid view.',
    category: 'Library & Offline',
    iconName: 'folder',
  },
  {
    title: 'WebDAV & SMB Sources',
    description: 'Connect private NAS or cloud music folders over WebDAV or SMB and rank source priority.',
    category: 'Library & Offline',
    iconName: 'server',
  },
  {
    title: 'Spotify Playlist Import',
    description: 'Bring your playlists over quickly and keep custom playlists and favorites stored on your device.',
    category: 'Library & Offline',
    iconName: 'list',
  },
  {
    title: 'Offline Downloads & Cache',
    description: 'Manage offline tracks, storage ceilings, and cache limits with low-overhead percentage updates.',
    category: 'Library & Offline',
    iconName: 'download',
  },
  {
    title: 'Local Backup & Restore',
    description: 'Export and restore your library and settings locally—zero mandatory cloud accounts or polling.',
    category: 'Library & Offline',
    iconName: 'fileCheck',
  },
  {
    title: 'Replay Listening Periods',
    description: 'Review your Weekly, Monthly, Yearly, and Lifetime listening history directly inside the app.',
    category: 'Library & Offline',
    iconName: 'history',
  },

  // Lyrics & Design (6)
  {
    title: 'Live Synced Lyrics',
    description: 'Follow each line in the player or open full lyrics. Hide the single-line preview under Appearance whenever you like.',
    category: 'Lyrics & Design',
    iconName: 'music',
  },
  {
    title: 'Lyric Cards & Story Export',
    description: 'Highlight lines to save or share as sleek flat artwork cards or vertical story videos.',
    category: 'Lyrics & Design',
    iconName: 'share',
  },
  {
    title: 'Liquid Glass Navigation',
    description: 'On Android 12+, enable refracting glass with a soft rim and touch-reactive highlight.',
    category: 'Lyrics & Design',
    iconName: 'sparkles',
  },
  {
    title: 'Seven Offline Font Styles',
    description: 'Try rounded Bellota, cursive Sacramento or five more fonts. All seven work offline.',
    category: 'Lyrics & Design',
    iconName: 'type',
  },
  {
    title: 'Reduce Animation',
    description: 'Skip page transitions and limit motion in the player by turning on Reduce animation in Appearance.',
    category: 'Lyrics & Design',
    iconName: 'eye',
  },
  {
    title: 'Verified In-App Updater',
    description: 'Checks GitHub releases and verifies size, SHA-256 hash, package ID, signature, and version code.',
    category: 'Lyrics & Design',
    iconName: 'smartphone',
  },
];

export const FEATURED_SCREENS = {
  home: {
    "id": "home-57",
    "title": "Cyberpunk Home",
    "category": "Library",
    "caption": "Browse mood mixes with neon shortcuts and the mini player in reach.",
    "image": "/images/home-57.png",
    "alt": "Cyberpunk Home in Krystra Music on Android 17."
  },
  player: {
    "id": "player-57",
    "title": "Cyberpunk player",
    "category": "Player",
    "caption": "Follow the current line and use the tick marks on the seek bar to find your place.",
    "image": "/images/player-57.png",
    "alt": "Cyberpunk player in Krystra Music on Android 17."
  },
  lyrics: {
    "id": "lyrics-57",
    "title": "Cyberpunk lyrics",
    "category": "Lyrics",
    "caption": "Read the current line in cyan while the artwork fades into the background.",
    "image": "/images/lyrics-57.png",
    "alt": "Cyberpunk lyrics in Krystra Music on Android 17."
  },
} satisfies Record<string, GalleryItem>;

export const GALLERY_ITEMS: GalleryItem[] = [
  ...Object.values(FEATURED_SCREENS),
  {
    "id": "appearance-57",
    "title": "Interface theme",
    "category": "Design",
    "caption": "Open Settings → Appearance and switch between Default and Cyberpunk.",
    "image": "/images/appearance-57.png",
    "alt": "Interface theme in Krystra Music on Android 17."
  },
  {
    "id": "default-appearance-57",
    "title": "Default interface",
    "category": "Design",
    "caption": "Keep the original rounded controls and the same appearance preferences.",
    "image": "/images/default-appearance-57.png",
    "alt": "Default interface in Krystra Music on Android 17."
  },
  {
    "id": "default-home-57",
    "title": "Default Home",
    "category": "Library",
    "caption": "Compare the original Home screen and mini player with Cyberpunk.",
    "image": "/images/default-home-57.png",
    "alt": "Default Home in Krystra Music on Android 17."
  },
  {
    "id": "settings-57",
    "title": "Cyberpunk settings",
    "category": "System",
    "caption": "Open Appearance or search for a setting on the dashboard.",
    "image": "/images/settings-57.png",
    "alt": "Cyberpunk settings in Krystra Music on Android 17."
  },
  {
    "id": "search-theme-57",
    "title": "Find the theme switch",
    "category": "Design",
    "caption": "Search for Cyberpunk from Settings and switch themes in the results.",
    "image": "/images/search-theme-57.png",
    "alt": "Find the theme switch in Krystra Music on Android 17."
  },
  {
    "id": "mode-light-57",
    "title": "Light mode",
    "category": "Design",
    "caption": "Use Cyberpunk with a light background and darker controls.",
    "image": "/images/mode-light-57.png",
    "alt": "Light mode in Krystra Music on Android 17."
  },
  {
    "id": "mode-dark-57",
    "title": "Dark mode",
    "category": "Design",
    "caption": "Keep the neon accents on a dark background.",
    "image": "/images/mode-dark-57.png",
    "alt": "Dark mode in Krystra Music on Android 17."
  },
  {
    "id": "mode-system-57",
    "title": "System mode",
    "category": "Design",
    "caption": "Let Android choose when the Cyberpunk interface switches to dark mode.",
    "image": "/images/mode-system-57.png",
    "alt": "System mode in Krystra Music on Android 17."
  },
  {
    "id": "accent-57",
    "title": "Sunset in Cyberpunk",
    "category": "Design",
    "caption": "Keep a custom Your lights palette when changing interface themes.",
    "image": "/images/accent-57.png",
    "alt": "Sunset in Cyberpunk in Krystra Music on Android 17."
  },
  {
    "id": "lights-57",
    "title": "Your lights palettes",
    "category": "Design",
    "caption": "Choose a saved palette, pick your own colors or match the cover.",
    "image": "/images/lights-57.png",
    "alt": "Your lights palettes in Krystra Music on Android 17."
  },
  {
    "id": "icons-57",
    "title": "Icon style options",
    "category": "Design",
    "caption": "Choose the fill, pack, weight and corners of your icons.",
    "image": "/images/icons-57.png",
    "alt": "Icon style options in Krystra Music on Android 17."
  },
  {
    "id": "font-selected-57",
    "title": "Bellota in Cyberpunk",
    "category": "Design",
    "caption": "Pick a font independently of the interface theme.",
    "image": "/images/font-selected-57.png",
    "alt": "Bellota in Cyberpunk in Krystra Music on Android 17."
  },
  {
    "id": "paused-57",
    "title": "Paused in Cyberpunk",
    "category": "Player",
    "caption": "Resume Violet Hour from the cyan play button.",
    "image": "/images/paused-57.png",
    "alt": "Paused in Cyberpunk in Krystra Music on Android 17."
  },
  {
    "id": "queue-57",
    "title": "Cyberpunk queue",
    "category": "Player",
    "caption": "Check the next tracks while keeping playback controls on screen.",
    "image": "/images/queue-57.png",
    "alt": "Cyberpunk queue in Krystra Music on Android 17."
  },
  {
    "id": "library-57",
    "title": "Cyberpunk library",
    "category": "Library",
    "caption": "Open downloads, local tracks and playlists from the library.",
    "image": "/images/library-57.png",
    "alt": "Cyberpunk library in Krystra Music on Android 17."
  },
  {
    "id": "local-57",
    "title": "Local music in Cyberpunk",
    "category": "Library",
    "caption": "Browse audio on your device by song, artist, album or playlist.",
    "image": "/images/local-57.png",
    "alt": "Local music in Cyberpunk in Krystra Music on Android 17."
  },
  {
    "id": "explore-57",
    "title": "Explore moods",
    "category": "Library",
    "caption": "Find playlists by mood, from Chill to Party.",
    "image": "/images/explore-57.png",
    "alt": "Explore moods in Krystra Music on Android 17."
  },
  {
    "id": "search-57",
    "title": "Cyberpunk search",
    "category": "Library",
    "caption": "Search YouTube, your library or add-ons from one screen.",
    "image": "/images/search-57.png",
    "alt": "Cyberpunk search in Krystra Music on Android 17."
  },
  {
    "id": "widgets-57",
    "title": "Widgets in Settings",
    "category": "Widgets",
    "caption": "Preview Curve and Lyrics in the Cyberpunk interface.",
    "image": "/images/widgets-57.png",
    "alt": "Widgets in Settings in Krystra Music on Android 17."
  },
  {
    "id": "lock-57",
    "title": "Lock screen settings",
    "category": "System",
    "caption": "Choose a clock size and artwork options for the lock screen player.",
    "image": "/images/lock-57.png",
    "alt": "Lock screen settings in Krystra Music on Android 17."
  },
  {
    "id": "playback-57",
    "title": "Playback options",
    "category": "Playback",
    "caption": "Open sound effects, choose output precision or set USB DAC preferences.",
    "image": "/images/playback-57.png",
    "alt": "Playback options in Krystra Music on Android 17."
  },
  {
    "id": "dsp-57",
    "title": "JamesDSP in Cyberpunk",
    "category": "Sound",
    "caption": "Find output gain, dynamics, bass and equalizer controls.",
    "image": "/images/dsp-57.png",
    "alt": "JamesDSP in Cyberpunk in Krystra Music on Android 17."
  },
  {
    "id": "privacy-57",
    "title": "Your Privacy",
    "category": "System",
    "caption": "Choose whether to save listening and search history or block screenshots.",
    "image": "/images/privacy-57.png",
    "alt": "Your Privacy in Krystra Music on Android 17."
  },
  {
    "id": "home-56",
    "title": "Home and mood mixes",
    "category": "Library",
    "caption": "Browse recommendations or return to Violet Hour from the mini player.",
    "image": "/images/home-56.png",
    "alt": "Home and mood mixes in Krystra Music on Android 17."
  },
  {
    "id": "player-56",
    "title": "Standard player",
    "category": "Player",
    "caption": "Play Violet Hour with artwork, a synced lyric line and a Hi-Res Lossless indicator.",
    "image": "/images/player-56.png",
    "alt": "Standard player in Krystra Music on Android 17."
  },
  {
    "id": "lyrics-56",
    "title": "Synced lyrics",
    "category": "Lyrics",
    "caption": "Follow the current line while keeping the seek bar and playback controls in reach.",
    "image": "/images/lyrics-56.png",
    "alt": "Synced lyrics in Krystra Music on Android 17."
  },
  {
    "id": "queue-56",
    "title": "Up next",
    "category": "Player",
    "caption": "See the next tracks from After the Sun and switch shuffle or repeat on.",
    "image": "/images/queue-56.png",
    "alt": "Up next in Krystra Music on Android 17."
  },
  {
    "id": "settings-56",
    "title": "Settings",
    "category": "System",
    "caption": "Search settings or open Appearance, Lock Screen and Content Preferences.",
    "image": "/images/settings-56.png",
    "alt": "Settings in Krystra Music on Android 17."
  },
  {
    "id": "appearance-56",
    "title": "Appearance",
    "category": "Design",
    "caption": "Set the theme, font, icons, colors and predictive back gestures.",
    "image": "/images/appearance-56.png",
    "alt": "Appearance in Krystra Music on Android 17."
  },
  {
    "id": "bellota-56",
    "title": "Bellota",
    "category": "Design",
    "caption": "Pick Bellota or preview the six other offline fonts, including Sacramento.",
    "image": "/images/bellota-56.png",
    "alt": "Bellota in Krystra Music on Android 17."
  },
  {
    "id": "light-56",
    "title": "Light theme",
    "category": "Design",
    "caption": "See the Appearance controls on a light background with Bellota selected.",
    "image": "/images/light-56.png",
    "alt": "Light theme in Krystra Music on Android 17."
  },
  {
    "id": "widgets-56",
    "title": "Widget gallery",
    "category": "Widgets",
    "caption": "Preview Curve and Lyrics and add them to your Android home screen.",
    "image": "/images/widgets-56.png",
    "alt": "Widget gallery in Krystra Music on Android 17."
  },
  {
    "id": "live-widgets-56",
    "title": "Curve and Lyrics on Android",
    "category": "Widgets",
    "caption": "Pause the song from Curve or follow the current line in Lyrics.",
    "image": "/images/live-widgets-56.png",
    "alt": "Curve and Lyrics on Android in Krystra Music on Android 17."
  },
  {
    "id": "pause-widgets-56",
    "title": "Paused widgets",
    "category": "Widgets",
    "caption": "Resume Violet Hour with the play button on either widget.",
    "image": "/images/pause-widgets-56.png",
    "alt": "Paused widgets in Krystra Music on Android 17."
  },
  {
    "id": "miscellaneous-56",
    "title": "Miscellaneous",
    "category": "System",
    "caption": "Open Widgets to choose Curve, Lyrics, Orbit or Matrix.",
    "image": "/images/miscellaneous-56.png",
    "alt": "Miscellaneous in Krystra Music on Android 17."
  },
  {
    "id": "icons-56",
    "title": "Icon style",
    "category": "Design",
    "caption": "Compare five packs, change stroke weight and switch between outline, duotone and filled icons.",
    "image": "/images/icons-56.png",
    "alt": "Icon style in Krystra Music on Android 17."
  },
  {
    "id": "lights-56",
    "title": "Your lights",
    "category": "Design",
    "caption": "Preview a palette, use colors from the album cover or create a custom mix.",
    "image": "/images/lights-56.png",
    "alt": "Your lights in Krystra Music on Android 17."
  },
  {
    "id": "glass-level-56",
    "title": "Liquid Glass intensity",
    "category": "Design",
    "caption": "Adjust the strength of Liquid Glass and reduce animation or dynamic blur.",
    "image": "/images/glass-level-56.png",
    "alt": "Liquid Glass intensity in Krystra Music on Android 17."
  },
  {
    "id": "lyrics-controls-56",
    "title": "Lyrics settings",
    "category": "Lyrics",
    "caption": "Change preview visibility, blur unfocused lines or choose a translation language.",
    "image": "/images/lyrics-controls-56.png",
    "alt": "Lyrics settings in Krystra Music on Android 17."
  },
  {
    "id": "preview-toggle-56",
    "title": "Lyrics in Settings search",
    "category": "Lyrics",
    "caption": "Search for lyrics to find the preview, blur, sources and translation controls.",
    "image": "/images/preview-toggle-56.png",
    "alt": "Lyrics in Settings search in Krystra Music on Android 17."
  },
  {
    "id": "hidden-56",
    "title": "Hidden lyric preview",
    "category": "Player",
    "caption": "Keep the artwork and playback controls visible without the one-line preview.",
    "image": "/images/hidden-56.png",
    "alt": "Hidden lyric preview in Krystra Music on Android 17."
  },
  {
    "id": "lyric-sources-56",
    "title": "Lyrics sources",
    "category": "Lyrics",
    "caption": "Reorder providers or prioritize lyrics with syllable timing.",
    "image": "/images/lyric-sources-56.png",
    "alt": "Lyrics sources in Krystra Music on Android 17."
  },
  {
    "id": "language-56",
    "title": "Translation language",
    "category": "Lyrics",
    "caption": "Follow the app language or search for a different translation language.",
    "image": "/images/language-56.png",
    "alt": "Translation language in Krystra Music on Android 17."
  },
  {
    "id": "home-bellota",
    "title": "Home in Bellota",
    "category": "Design",
    "caption": "The violet wordmark above listening recommendations.",
    "image": "/images/home-bellota.png",
    "alt": "Home in Bellota in Krystra Music on Android 17."
  },
  {
    "id": "player-bellota",
    "title": "Player in Bellota",
    "category": "Player",
    "caption": "Now Playing with a synced line, track progress and playback controls.",
    "image": "/images/player-bellota.png",
    "alt": "Player in Bellota in Krystra Music on Android 17."
  },
  {
    "id": "live-orbit-matrix",
    "title": "Orbit and Matrix on Android",
    "category": "Widgets",
    "caption": "Orbit shows the cover and controls. The Matrix cover fills in as the track plays.",
    "image": "/images/live-orbit-matrix.png",
    "alt": "Orbit and Matrix on Android in Krystra Music on Android 17."
  },
  {
    "id": "orbit-matrix",
    "title": "Orbit and Matrix previews",
    "category": "Widgets",
    "caption": "Choose a circular cover or a dot-matrix display.",
    "image": "/images/orbit-matrix.png",
    "alt": "Orbit and Matrix previews in Krystra Music on Android 17."
  },
  {
    "id": "settings-more-55",
    "title": "More settings",
    "category": "System",
    "caption": "Your Privacy, Update, Language and Miscellaneous.",
    "image": "/images/settings-more-55.png",
    "alt": "More settings in Krystra Music on Android 17."
  },
  {
    "id": "accounts-55",
    "title": "Account and integrations",
    "category": "Library",
    "caption": "Google, Spotify, Discord and scrobbling connections.",
    "image": "/images/accounts-55.png",
    "alt": "Account and integrations in Krystra Music on Android 17."
  },
  {
    "id": "sources-55",
    "title": "Sources",
    "category": "Playback",
    "caption": "Manage audio sources, including Tidal Hi-Fi and Krystra Music Hi-Res Lossless.",
    "image": "/images/sources-55.png",
    "alt": "Sources in Krystra Music on Android 17."
  },
  {
    "id": "tidal-55",
    "title": "Tidal Hi-Fi",
    "category": "Playback",
    "caption": "Open optional TIDAL sign-in and manage the primary server and failover in Sources.",
    "image": "/images/tidal-55.png",
    "alt": "Tidal Hi-Fi in Krystra Music on Android 17."
  },
  {
    "id": "orbit-paused-55",
    "title": "Orbit and Matrix paused",
    "category": "Widgets",
    "caption": "Both widgets show a play button while playback is paused.",
    "image": "/images/orbit-paused-55.png",
    "alt": "Orbit and Matrix paused in Krystra Music on Android 17."
  },
  {
    "id": "app-info",
    "title": "Violet app icon",
    "category": "System",
    "caption": "The signed app and its violet launcher icon in Android 17 App info.",
    "image": "/images/app-info.png",
    "alt": "Violet app icon in Krystra Music on Android 17."
  },
  {
    "id": "launcher",
    "title": "Android home screen",
    "category": "System",
    "caption": "Launch Krystra Music from the violet icon on the Android home screen.",
    "image": "/images/launcher.png",
    "alt": "Android home screen in Krystra Music on Android 17."
  },
  {
    "id": "home-sacramento-light",
    "title": "Home in Sacramento",
    "category": "Design",
    "caption": "The violet wordmark and Sacramento on the light theme.",
    "image": "/images/home-sacramento-light.png",
    "alt": "Home in Sacramento in Krystra Music on Android 17."
  },
  {
    "id": "player-sacramento",
    "title": "Player in Sacramento",
    "category": "Player",
    "caption": "Song title, artist and playback controls with Sacramento selected.",
    "image": "/images/player-sacramento.png",
    "alt": "Player in Sacramento in Krystra Music on Android 17."
  },
  {
    "id": "v11-first-mini",
    "title": "Mini player",
    "category": "Player",
    "caption": "Play or pause without leaving Settings. Spectrum colors carry through to the switches and tabs.",
    "image": "/images/v11-first-mini.png",
    "alt": "Mini player in Krystra Music. Play or pause without leaving Settings. Spectrum colors carry through to the switches and tabs."
  },
  {
    "id": "v11-first-search",
    "title": "Settings search",
    "category": "System",
    "caption": "Search for Duotone to jump straight to Icon style.",
    "image": "/images/v11-first-search.png",
    "alt": "Settings search in Krystra Music. Search for Duotone to jump straight to Icon style."
  },
  {
    "id": "v11-first-playing",
    "title": "Now playing",
    "category": "Player",
    "caption": "Pause a local Hi-Res Lossless track. The colored seek bar shows progress and the controls stay ring-free.",
    "image": "/images/v11-first-playing.png",
    "alt": "Now playing in Krystra Music. Pause a local Hi-Res Lossless track. The colored seek bar shows progress and the controls stay ring-free."
  },
  {
    "id": "v11-first-large",
    "title": "Larger text",
    "category": "System",
    "caption": "At 140% text size on this phone, the Settings tiles switch to a single column.",
    "image": "/images/v11-first-large.png",
    "alt": "Larger text in Krystra Music. At 140% text size on this phone, the Settings tiles switch to a single column."
  },
  {
    "id": "v11-lock-player",
    "title": "Lock screen player",
    "category": "Player",
    "caption": "Control playback, seek or open lyrics without leaving the lock screen.",
    "image": "/images/v11-lock-player.png",
    "alt": "Lock screen player in Krystra Music on Android 17. Control playback, seek or open lyrics without leaving the lock screen."
  },
  {
    "id": "v11-home-season",
    "title": "Seasonal Home",
    "category": "Design",
    "caption": "Tap the Santa hat between December 1 and January 6 to start the Christmas playlist.",
    "image": "/images/v11-home-season.png?v=53",
    "alt": "Seasonal Home in Krystra Music on Android 17. Tap the Santa hat between December 1 and January 6 to start the Christmas playlist."
  },
  {
    "id": "v11-buffering",
    "title": "Smart track buffering",
    "category": "Player",
    "caption": "Keep a temporary copy as you listen for smoother seeking and short network interruptions.",
    "image": "/images/v11-buffering.png",
    "alt": "Smart track buffering in Krystra Music on Android 17. Keep a temporary copy as you listen for smoother seeking and short network interruptions."
  },
  {
    "id": "v11-lock-settings",
    "title": "Lock screen settings",
    "category": "System",
    "caption": "Choose a large or compact clock and decide when artwork plays.",
    "image": "/images/v11-lock-settings.png",
    "alt": "Lock screen settings in Krystra Music on Android 17. Choose a large or compact clock and decide when artwork plays."
  },
  {
    "id": "v11-jamesdsp",
    "title": "JamesDSP",
    "category": "Sound",
    "caption": "Choose effects and equalizers, then save the sound as a preset.",
    "image": "/images/v11-jamesdsp.png",
    "alt": "Krystra Music on Android 17. Choose effects and equalizers, then save the sound as a preset."
  },
  {
    "id": "v11-parametric-eq",
    "title": "Parametric EQ",
    "category": "Sound",
    "caption": "Adjust preamp gain and individual bands or import an EqualizerAPO profile.",
    "image": "/images/v11-parametric-eq.png",
    "alt": "Krystra Music on Android 17. Adjust preamp gain and individual bands or import an EqualizerAPO profile."
  },
  {
    "id": "v11-privacy",
    "title": "Your Privacy",
    "category": "System",
    "caption": "Pause listening or search history independently and block screenshots.",
    "image": "/images/v11-privacy.png",
    "alt": "Krystra Music on Android 17. Pause listening or search history independently and block screenshots."
  },
  {
    "id": "v11-dynamic-bass",
    "title": "Dynamic bass boost",
    "category": "Sound",
    "caption": "Set the maximum gain for dynamic bass boost.",
    "image": "/images/v11-dynamic-bass.png",
    "alt": "Krystra Music on Android 17. Set the maximum gain for dynamic bass boost."
  },
  {
    "id": "v11-heart",
    "title": "Like animation",
    "category": "Player",
    "caption": "See the heart animation when you like a track in the player.",
    "image": "/images/v11-heart.png",
    "alt": "Krystra Music on Android 17. See the heart animation when you like a track in the player."
  },
  {
    "id": "player",
    "title": "Now Playing",
    "category": "Player",
    "caption": "Swipe-responsive player tinted directly from the track cover with quick access to lyrics, queue, and cast.",
    "image": "/images/player.png",
    "alt": "Krystra Music Now Playing screen playing After the Rain"
  },
  {
    "id": "eightd",
    "title": "8D Audio Radar",
    "category": "Sound",
    "caption": "Circular stereo rotation visualizer with Chill, Balanced, and Extreme presets plus speed, depth, and reverb.",
    "image": "/images/eightd.png",
    "alt": "Krystra Music 8D Audio Sound Effects screen"
  },
  {
    "id": "eq-curve",
    "title": "7-Band Equalizer",
    "category": "Sound",
    "caption": "Dynamic and Manual EQ from 60 Hz to 14 kHz with instant preset switching and L/R stereo balance.",
    "image": "/images/eq-curve.png",
    "alt": "Krystra Music 7-band equalizer screen with Electronic preset"
  },
  {
    "id": "reverb",
    "title": "Reverb & Speed",
    "category": "Sound",
    "caption": "Acoustic room simulation (Room, Studio, Bathroom, Plate, Concert) paired with Slowed + Reverb and Nightcore.",
    "image": "/images/reverb.png",
    "alt": "Krystra Music Reverb and Speed & Pitch controls"
  },
  {
    "id": "synced",
    "title": "Synchronized Lyrics",
    "category": "Lyrics",
    "caption": "Time-synced lines glow as they play over an artwork-tinted backdrop with one-tap sharing.",
    "image": "/images/synced.png",
    "alt": "Krystra Music synchronized lyrics view"
  },
  {
    "id": "card-flat",
    "title": "Lyric Share Card",
    "category": "Lyrics",
    "caption": "Pick your favorite lines and export them as a crisp cover-matched image card with optional watermark.",
    "image": "/images/card-flat.png?v=53",
    "alt": "Krystra Music lyric share card creator"
  },
  {
    "id": "card-story",
    "title": "Vertical Story Card",
    "category": "Lyrics",
    "caption": "Convert any selected verse into a vertical story layout ready for sharing in seconds.",
    "image": "/images/card-story.png?v=53",
    "alt": "Krystra Music vertical lyric story card"
  },
  {
    "id": "album-local",
    "title": "Local Album View",
    "category": "Library",
    "caption": "Deep plum artwork gradients, quick Play and Shuffle pills, and clean tracklists for offline albums.",
    "image": "/images/album-local.png",
    "alt": "Krystra Music local album view for City Lights"
  },
  {
    "id": "local-albums",
    "title": "Local Library Hub",
    "category": "Library",
    "caption": "Jump between Songs, Artists, Albums, Playlists, and Folders without signing in to any account.",
    "image": "/images/local-albums.png",
    "alt": "Krystra Music local music library tabs"
  },
  {
    "id": "player-comfortaa",
    "title": "Comfortaa Theme",
    "category": "Design",
    "caption": "Now Playing styled in Comfortaa showing how typography shifts the mood across the entire player.",
    "image": "/images/player-comfortaa.png",
    "alt": "Krystra Music Now Playing with Comfortaa font enabled"
  },
  {
    "id": "replay",
    "title": "Replay History",
    "category": "Library",
    "caption": "Track your listening patterns across Weekly, Monthly, Yearly, and Lifetime windows—kept locally.",
    "image": "/images/replay.png",
    "alt": "Krystra Music Replay history periods"
  },
  {
    "id": "update",
    "title": "In-App GitHub Updater",
    "category": "System",
    "caption": "Connect a read-only GitHub token to check private releases with full SHA-256 and signature verification.",
    "image": "/images/update.png?v=53",
    "alt": "Krystra Music in-app Update settings screen"
  },
  {
    "id": "output",
    "title": "Audio output",
    "category": "Sound",
    "caption": "Switch playback devices and inspect the active PCM format and sample rate.",
    "image": "/images/output.png",
    "alt": "Audio output in Krystra Music on Android 17."
  },
  {
    "id": "pipeline",
    "title": "Audio pipeline",
    "category": "Sound",
    "caption": "Check the live signal path from decoder and resampler to output.",
    "image": "/images/pipeline.png",
    "alt": "Audio pipeline in Krystra Music on Android 17."
  },
  {
    "id": "timer",
    "title": "Sleep timer",
    "category": "Player",
    "caption": "Pause playback after the current track, a preset duration or a custom countdown with fade-out.",
    "image": "/images/timer.png",
    "alt": "Sleep timer in Krystra Music on Android 17."
  },
  {
    "id": "info",
    "title": "Song info",
    "category": "Player",
    "caption": "Inspect album, release date, plays, likes and metadata directly from the player.",
    "image": "/images/info.png",
    "alt": "Song info in Krystra Music on Android 17."
  },
  {
    "id": "player-actions",
    "title": "Player quick actions",
    "category": "Player",
    "caption": "Like, convert to video, add to a playlist, start radio or inspect song info.",
    "image": "/images/player-actions.png",
    "alt": "Player quick actions in Krystra Music on Android 17."
  },
  {
    "id": "player-options",
    "title": "More playback options",
    "category": "Player",
    "caption": "Open the sleep timer, lyrics offset, copy log and queue tools from Now Playing.",
    "image": "/images/player-options.png",
    "alt": "More playback options in Krystra Music on Android 17."
  },
  {
    "id": "lyric-actions",
    "title": "Select a lyric line",
    "category": "Lyrics",
    "caption": "Highlight lines in synced lyrics to copy or share as a card or story.",
    "image": "/images/lyric-actions.png",
    "alt": "Select a lyric line in Krystra Music on Android 17."
  },
  {
    "id": "video-card",
    "title": "Lyrics video card",
    "category": "Lyrics",
    "caption": "Preview a square video card with the Krystra Music wordmark.",
    "image": "/images/video-card.png?v=53",
    "alt": "Lyrics video card in Krystra Music on Android 17."
  },
  {
    "id": "card-unbranded",
    "title": "Card without a logo",
    "category": "Lyrics",
    "caption": "Turn off Show Krystra Music logo to leave the artwork and selected lyrics on their own.",
    "image": "/images/card-unbranded.png?v=53",
    "alt": "Card without a logo in Krystra Music on Android 17."
  },
  {
    "id": "home-comfortaa",
    "title": "Home in Comfortaa",
    "category": "Design",
    "caption": "Home in Comfortaa screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/home-comfortaa.png?v=53",
    "alt": "Home in Comfortaa in Krystra Music on Android 17."
  },
  {
    "id": "playing-8d",
    "title": "8D Audio during playback",
    "category": "Design",
    "caption": "8D Audio during playback screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/playing-8d.png",
    "alt": "8D Audio during playback in Krystra Music on Android 17."
  },
  {
    "id": "welcome",
    "title": "Welcome and display name",
    "category": "Library",
    "caption": "Welcome and display name screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/welcome.png?v=53",
    "alt": "Welcome and display name in Krystra Music on Android 17."
  },
  {
    "id": "connect-start",
    "title": "Optional YouTube sign-in",
    "category": "Library",
    "caption": "Optional YouTube sign-in screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/connect-start.png?v=53",
    "alt": "Optional YouTube sign-in in Krystra Music on Android 17."
  },
  {
    "id": "library",
    "title": "Library",
    "category": "Library",
    "caption": "Library screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/library.png",
    "alt": "Library in Krystra Music on Android 17."
  },
  {
    "id": "library-play",
    "title": "Library and listening highlights",
    "category": "Library",
    "caption": "Library and listening highlights screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/library-play.png",
    "alt": "Library and listening highlights in Krystra Music on Android 17."
  },
  {
    "id": "create-filled",
    "title": "Playlist privacy",
    "category": "Library",
    "caption": "Playlist privacy screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/create-filled.png",
    "alt": "Playlist privacy in Krystra Music on Android 17."
  },
  {
    "id": "import",
    "title": "Import a Spotify playlist",
    "category": "Library",
    "caption": "Import a Spotify playlist screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/import.png",
    "alt": "Import a Spotify playlist in Krystra Music on Android 17."
  },
  {
    "id": "permission",
    "title": "Android media permission",
    "category": "Library",
    "caption": "Android media permission screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/permission.png",
    "alt": "Android media permission in Krystra Music on Android 17."
  },
  {
    "id": "downloads",
    "title": "Downloads",
    "category": "Library",
    "caption": "Downloads screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/downloads.png",
    "alt": "Downloads in Krystra Music on Android 17."
  },
  {
    "id": "local",
    "title": "Music on this device",
    "category": "Library",
    "caption": "Music on this device screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/local.png",
    "alt": "Music on this device in Krystra Music on Android 17."
  },
  {
    "id": "local-songs",
    "title": "Song list",
    "category": "Library",
    "caption": "Song list screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/local-songs.png",
    "alt": "Song list in Krystra Music on Android 17."
  },
  {
    "id": "grid",
    "title": "Artwork grid",
    "category": "Library",
    "caption": "Artwork grid screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/grid.png",
    "alt": "Artwork grid in Krystra Music on Android 17."
  },
  {
    "id": "local-sort",
    "title": "Sort and change layout",
    "category": "Library",
    "caption": "Sort and change layout screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/local-sort.png",
    "alt": "Sort and change layout in Krystra Music on Android 17."
  },
  {
    "id": "local-search",
    "title": "Find a track",
    "category": "Library",
    "caption": "Find a track screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/local-search.png",
    "alt": "Find a track in Krystra Music on Android 17."
  },
  {
    "id": "local-artists",
    "title": "Artists",
    "category": "Library",
    "caption": "Artists screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/local-artists.png",
    "alt": "Artists in Krystra Music on Android 17."
  },
  {
    "id": "album-pos",
    "title": "Playback options",
    "category": "Library",
    "caption": "Playback options screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/album-pos.png",
    "alt": "Playback options in Krystra Music on Android 17."
  },
  {
    "id": "local-folders",
    "title": "Music folders",
    "category": "Library",
    "caption": "Music folders screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/local-folders.png",
    "alt": "Music folders in Krystra Music on Android 17."
  },
  {
    "id": "playlist-new",
    "title": "Create a local playlist",
    "category": "Library",
    "caption": "Create a local playlist screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/playlist-new.png",
    "alt": "Create a local playlist in Krystra Music on Android 17."
  },
  {
    "id": "playlist-made",
    "title": "Playlists and liked songs",
    "category": "Library",
    "caption": "Playlists and liked songs screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/playlist-made.png",
    "alt": "Playlists and liked songs in Krystra Music on Android 17."
  },
  {
    "id": "local-settings",
    "title": "Folder and audio filtering",
    "category": "Library",
    "caption": "Folder and audio filtering screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/local-settings.png",
    "alt": "Folder and audio filtering in Krystra Music on Android 17."
  },
  {
    "id": "listen",
    "title": "Album queue in the mini player",
    "category": "Player",
    "caption": "Album queue in the mini player screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/listen.png",
    "alt": "Album queue in the mini player in Krystra Music on Android 17."
  },
  {
    "id": "queue",
    "title": "Up next and playback order",
    "category": "Player",
    "caption": "Up next and playback order screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/queue.png",
    "alt": "Up next and playback order in Krystra Music on Android 17."
  },
  {
    "id": "select2",
    "title": "Select lyrics to share",
    "category": "Player",
    "caption": "Select lyrics to share screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/select2.png",
    "alt": "Select lyrics to share in Krystra Music on Android 17."
  },
  {
    "id": "card2",
    "title": "Lyrics video preview",
    "category": "Player",
    "caption": "Lyrics video preview screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/card2.png?v=53",
    "alt": "Lyrics video preview in Krystra Music on Android 17."
  },
  {
    "id": "fx",
    "title": "Sound Effects overview",
    "category": "Sound",
    "caption": "Sound Effects overview screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/fx.png",
    "alt": "Sound Effects overview in Krystra Music on Android 17."
  },
  {
    "id": "tune",
    "title": "Reverb fine tuning",
    "category": "Sound",
    "caption": "Reverb fine tuning screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/tune.png",
    "alt": "Reverb fine tuning in Krystra Music on Android 17."
  },
  {
    "id": "fxbottom",
    "title": "Playback speed and pitch",
    "category": "Sound",
    "caption": "Playback speed and pitch screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/fxbottom.png",
    "alt": "Playback speed and pitch in Krystra Music on Android 17."
  },
  {
    "id": "speed",
    "title": "Slowed preset and volume limit",
    "category": "Sound",
    "caption": "Slowed preset and volume limit screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/speed.png",
    "alt": "Slowed preset and volume limit in Krystra Music on Android 17."
  },
  {
    "id": "eq-dynamic",
    "title": "Dynamic tone control",
    "category": "Sound",
    "caption": "Dynamic tone control screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/eq-dynamic.png",
    "alt": "Dynamic tone control in Krystra Music on Android 17."
  },
  {
    "id": "eq-manual",
    "title": "Manual seven-band equalizer",
    "category": "Sound",
    "caption": "Manual seven-band equalizer screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/eq-manual.png",
    "alt": "Manual seven-band equalizer in Krystra Music on Android 17."
  },
  {
    "id": "eq-balance",
    "title": "Balance and system equalizer",
    "category": "Sound",
    "caption": "Balance and system equalizer screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/eq-balance.png",
    "alt": "Balance and system equalizer in Krystra Music on Android 17."
  },
  {
    "id": "presets",
    "title": "Equalizer presets",
    "category": "Sound",
    "caption": "Equalizer presets screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/presets.png",
    "alt": "Equalizer presets in Krystra Music on Android 17."
  },
  {
    "id": "preset2",
    "title": "More presets",
    "category": "Sound",
    "caption": "More presets screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/preset2.png",
    "alt": "More presets in Krystra Music on Android 17."
  },
  {
    "id": "wifi",
    "title": "Wi-Fi streaming quality",
    "category": "System",
    "caption": "Wi-Fi streaming quality screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/wifi.png",
    "alt": "Wi-Fi streaming quality in Krystra Music on Android 17."
  },
  {
    "id": "mobile",
    "title": "Mobile streaming quality",
    "category": "System",
    "caption": "Mobile streaming quality screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/mobile.png",
    "alt": "Mobile streaming quality in Krystra Music on Android 17."
  },
  {
    "id": "spotify",
    "title": "Spotify sign-in",
    "category": "Library",
    "caption": "Spotify sign-in screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/spotify.png",
    "alt": "Spotify sign-in in Krystra Music on Android 17."
  },
  {
    "id": "discord",
    "title": "Discord Rich Presence",
    "category": "Library",
    "caption": "Discord Rich Presence screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/discord.png",
    "alt": "Discord Rich Presence in Krystra Music on Android 17."
  },
  {
    "id": "discord2",
    "title": "Rich Presence preview",
    "category": "Library",
    "caption": "Rich Presence preview screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/discord2.png",
    "alt": "Rich Presence preview in Krystra Music on Android 17."
  },
  {
    "id": "brainz",
    "title": "ListenBrainz setup",
    "category": "Library",
    "caption": "ListenBrainz setup screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/brainz.png",
    "alt": "ListenBrainz setup in Krystra Music on Android 17."
  },
  {
    "id": "lastfm",
    "title": "Last.fm setup",
    "category": "Library",
    "caption": "Last.fm setup screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/lastfm.png",
    "alt": "Last.fm setup in Krystra Music on Android 17."
  },
  {
    "id": "resonance",
    "title": "Resonance setup",
    "category": "Library",
    "caption": "Resonance setup screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/resonance.png",
    "alt": "Resonance setup in Krystra Music on Android 17."
  },
  {
    "id": "addon",
    "title": "Add a source",
    "category": "Library",
    "caption": "Add a source screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/addon.png",
    "alt": "Add a source in Krystra Music on Android 17."
  },
  {
    "id": "webdav",
    "title": "WebDAV setup",
    "category": "Library",
    "caption": "WebDAV setup screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/webdav.png",
    "alt": "WebDAV setup in Krystra Music on Android 17."
  },
  {
    "id": "smb",
    "title": "SMB share setup",
    "category": "Library",
    "caption": "SMB share setup screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/smb.png",
    "alt": "SMB share setup in Krystra Music on Android 17."
  },
  {
    "id": "downloads-settings",
    "title": "Offline downloads and sync",
    "category": "System",
    "caption": "Offline downloads and sync screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/downloads-settings.png",
    "alt": "Offline downloads and sync in Krystra Music on Android 17."
  },
  {
    "id": "download-choice",
    "title": "Download quality",
    "category": "System",
    "caption": "Download quality screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/download-choice.png",
    "alt": "Download quality in Krystra Music on Android 17."
  },
  {
    "id": "playback",
    "title": "Playback and output precision",
    "category": "System",
    "caption": "Playback and output precision screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/playback.png",
    "alt": "Playback and output precision in Krystra Music on Android 17."
  },
  {
    "id": "playback2",
    "title": "Automix and karaoke",
    "category": "System",
    "caption": "Automix and karaoke screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/playback2.png",
    "alt": "Automix and karaoke in Krystra Music on Android 17."
  },
  {
    "id": "playback3",
    "title": "Haptics, Bluetooth and spatial audio",
    "category": "System",
    "caption": "Haptics, Bluetooth and spatial audio screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/playback3.png",
    "alt": "Haptics, Bluetooth and spatial audio in Krystra Music on Android 17."
  },
  {
    "id": "automix",
    "title": "Automix performance",
    "category": "System",
    "caption": "Automix performance screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/automix.png",
    "alt": "Automix performance in Krystra Music on Android 17."
  },
  {
    "id": "perfect",
    "title": "Bit-perfect output",
    "category": "System",
    "caption": "Bit-perfect output screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/perfect.png",
    "alt": "Bit-perfect output in Krystra Music on Android 17."
  },
  {
    "id": "content",
    "title": "Content preferences",
    "category": "Design",
    "caption": "Content preferences screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/content.png",
    "alt": "Content preferences in Krystra Music on Android 17."
  },
  {
    "id": "home-layout",
    "title": "Customize Home",
    "category": "Design",
    "caption": "Customize Home screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/home-layout.png",
    "alt": "Customize Home in Krystra Music on Android 17."
  },
  {
    "id": "glass",
    "title": "Liquid Glass navigation",
    "category": "Design",
    "caption": "Liquid Glass navigation screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/glass.png",
    "alt": "Liquid Glass navigation in Krystra Music on Android 17."
  },
  {
    "id": "glass-player",
    "title": "Collapsed glass mini player",
    "category": "Design",
    "caption": "Collapsed glass mini player screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/glass-player.png",
    "alt": "Collapsed glass mini player in Krystra Music on Android 17."
  },
  {
    "id": "canvas",
    "title": "Spotify Canvas setup",
    "category": "Design",
    "caption": "Spotify Canvas setup screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/canvas.png",
    "alt": "Spotify Canvas setup in Krystra Music on Android 17."
  },
  {
    "id": "lucida-list",
    "title": "Lucida Handwriting selected",
    "category": "Design",
    "caption": "Lucida Handwriting selected screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/lucida-list.png",
    "alt": "Lucida Handwriting selected in Krystra Music on Android 17."
  },
  {
    "id": "segoe-list",
    "title": "Segoe Script selected",
    "category": "Design",
    "caption": "Segoe Script selected screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/segoe-list.png",
    "alt": "Segoe Script selected in Krystra Music on Android 17."
  },
  {
    "id": "storage",
    "title": "Storage and cache",
    "category": "System",
    "caption": "Storage and cache screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/storage.png",
    "alt": "Storage and cache in Krystra Music on Android 17."
  },
  {
    "id": "backup",
    "title": "Backup and Restore",
    "category": "System",
    "caption": "Backup and Restore screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/backup.png",
    "alt": "Backup and Restore in Krystra Music on Android 17."
  },
  {
    "id": "language",
    "title": "App language",
    "category": "System",
    "caption": "App language screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/language.png",
    "alt": "App language in Krystra Music on Android 17."
  },
  {
    "id": "languages",
    "title": "Language picker",
    "category": "System",
    "caption": "Language picker screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/languages.png",
    "alt": "Language picker in Krystra Music on Android 17."
  },
  {
    "id": "languages2",
    "title": "More languages",
    "category": "System",
    "caption": "More languages screen captured on Android 17 in Krystra Music V1.1-First release.",
    "image": "/images/languages2.png",
    "alt": "More languages in Krystra Music on Android 17."
  }
];

export const FAQ_ITEMS = [
  {
    q: 'Do I need to sign in to use Krystra Music?',
    a: 'No. To listen right away without an account, open Library → Local music and allow audio file access. Signing in is only needed if you want to browse YouTube Music recommendations or connect personal playlists.',
  },
  {
    q: 'Can I update from the v1.1 beta without uninstalling?',
    a: 'Install one signed APK over your existing v1.1 build to keep your library and settings. Build 57 uses the same signing key as earlier v1.1 builds.',
  },
  {
    q: 'Can I install v1.1 over v1.0?',
    a: 'Android requires a fresh install because v1.1 uses a new signing key. In v1.0, go to Settings → Backup and Restore → Export data. Save and check the JSON file outside the app before uninstalling. Keep separate copies of your downloads. Install v1.1, use Import data to restore settings and listening history, then sign in again.',
  },
  {
    q: 'What changed in v1.1?',
    a: 'In build 57, open Settings → Appearance → Interface theme to choose Cyberpunk or Default. You can switch at any time and keep your colors, font and icons. The player still shows synced lyrics. Find Curve, Lyrics, Orbit and Matrix in Miscellaneous → Widgets.',
  },
  {
    q: 'Which APK file should I download?',
    a: 'Choose Universal if you are unsure. Most recent phones and tablets use arm64-v8a. Older 32-bit ARM devices use armeabi-v7a. Choose x86_64 for compatible emulators and Intel or AMD devices.',
  },
  {
    q: 'Why does the download link ask me to sign in to GitHub?',
    a: 'The APKs are hosted in the private AkhandXSingh/KrystraMusic repository. Only GitHub accounts with access to that repository can download the APKs or connect a read-only fine-grained token inside Settings → Update.',
  },
  {
    q: 'How does Krystra verify updates before installing?',
    a: 'Before opening the installer, Krystra checks the file size, SHA-256 digest, package name, signing certificate and version code. Updates with a matching signing key can be installed over your existing copy. Moving from v1.0 to v1.1 requires a backup and a fresh install.',
  },
  {
    q: 'Will 8D Audio and the Equalizer work with a USB DAC?',
    a: 'Audio effects apply to decoded playback. When bit-perfect output or passthrough is active for a USB DAC, Android routes the stream directly and can bypass DSP processing like 8D Audio, reverb, and the equalizer.',
  },
  {
    q: 'Is Krystra Music affiliated with Google or YouTube?',
    a: 'No. Krystra Music is an independent GPL-3.0 open-source Android project developed by Akhand Pratap Singh. Use connected media services in accordance with the permissions and terms that apply to them.',
  },
];

export const CHANGELOG_RELEASES: ChangelogRelease[] = [
  {
    "version": "V1.1-First release",
    "tag": "v1.1",
    "date": "January 1, 2027",
    "isLatest": true,
    "headline": "Choose the new Cyberpunk interface or keep the original look",
    "groups": [
      {
        "heading": "Cyberpunk interface · build 57",
        "items": [
          "Open Settings → Appearance → Interface theme and choose Default or Cyberpunk. Existing installations start on Default.",
          "Cyberpunk brings neon accents, angled panels and a grid backdrop to the Android interface. The player adds a graduated seek bar and matching transport controls.",
          "Keep your preferred light or dark mode, font, icon style and Your lights palette. Return to Default at any time without resetting these choices."
        ]
      },
      {
        "heading": "Standard player and synced lyrics · build 56",
        "items": [
          "Removed the Player design and Lyrics style options. Music opens in the standard player with the usual seek bar, artwork and playback controls.",
          "The current lyric line still follows the song. Hide lyrics preview turns off that line without closing access to full lyrics.",
          "Upgrades keep the preview choice from the last active layout. The Curve, Lyrics, Orbit and Matrix widgets remain available in Miscellaneous."
        ]
      },
      {
        "heading": "Motion, lyrics and home screen · build 55",
        "items": [
          "Build 55 introduced optional lyric effects. Build 56 restores the standard synced lyrics view.",
          "Pages expand from the tap location. Tabs, panels, player gestures and touch feedback use Square-inspired transitions. Reduce animation keeps navigation immediate.",
          "Open Settings → Miscellaneous → Widgets to add Curve, Lyrics, Orbit or Matrix. The Dot-Play gallery excludes Dot and Pill.",
          "Widget buttons now follow the active player when you pause or resume. Lyrics preview descriptions are translated across the supported languages.",
          "Use Sources → Tidal Hi-Fi for TIDAL sign-in, custom client ID and library access. The separate Accounts entry and High performance mode are gone.",
          "Bellota and Sacramento are available offline. Old Caveat and Legacy preferences fall back to Default."
        ]
      },
      {
        "heading": "Player designs, widgets and Bellota · build 54",
        "items": [
          "Build 54 introduced alternate player layouts. Build 56 returns all users to the standard player.",
          "Build 54 introduced the widget gallery. Lyrics follows timed lines when available and shows track details otherwise.",
          "Choose Bellota under Appearance → Font. Caveat and Legacy font selections return to Default. Sacramento remains available.",
          "Sign in directly from Sources → Tidal Hi-Fi with the bundled public client ID. Build 55 moves the custom ID into this source. TIDAL library access and independent playback servers remain separate."
        ]
      },
      {
        "heading": "Violet artwork and handwritten fonts · build 53",
        "items": [
          "The launcher uses the violet Krystra Music icon. The transparent wordmark appears on Home, the welcome screen, mixes, Replay and lyric cards.",
          "Build 53 introduced Caveat and Sacramento for offline use. Build 54 replaces Caveat with Bellota.",
          "Build 53 uses the same signing key as earlier v1.1 builds. Install it over your current v1.1 app to keep your library and preferences."
        ]
      },
      {
        "heading": "Settings",
        "items": [
          "The new Settings home groups related controls in illustrated tiles. Appearance, Playback, Downloads, Your Privacy and Update lead each group. The summaries show your current choices.",
          "Open Audio quality for Wi-Fi, mobile data, Direct Source Stream and Dolby Atmos. Sources also has its own shortcut. Search still looks across every category.",
          "Installing over the signed private beta keeps your library and preferences. The update checker recognizes this version as stable."
        ]
      },
      {
        "heading": "Icon style",
        "items": [
          "Open Settings → Appearance → Icon style for Outline, Duotone or Filled. Preview Prism, Cupertino, Facet, Dots and Classic, adjust the line weight, or show likes as stars.",
          "Use rounded or square ends on the line packs. Facet keeps sharp corners and Dots keeps round dots.",
          "Changes take effect immediately. Restore Krystra icons returns to the original appearance.",
          "Removed the colored ring from the play and pause buttons in the player, mini players and Your lights preview. The seek bar keeps its selected colors."
        ]
      },
      {
        "heading": "Your lights",
        "items": [
          "Open Settings → Appearance → Your lights to preview colors on light and dark surfaces. Choose a preset, follow the current cover, or use white in dark mode and black in light mode.",
          "Choose Smooth or Bands for progress bars, tabs and switches. Monochrome also grays the widgets and player backdrop. The color-blind-safe palette is available all year. Harvest and Holiday appear in November and December.",
          "Create your own palette with two to seven colors, reverse their order, and reuse saved and recent colors. Mix colors with the wheel, RGB, HSL or hex codes, or sample a photo, cover or supported wallpaper.",
          "Select Krystra default to restore the original look and keep your saved colors."
        ]
      },
      {
        "heading": "Lock screen and player",
        "items": [
          "Turn on Lock screen player in Settings → Lock Screen. Allow display over other apps if Android asks. Choose a clock size, cover style, shortcuts and whether to show the player while paused. Swipe up to reach Android’s normal unlock prompt.",
          "View lyrics, seek and control playback over the lock screen. The player follows Your Privacy → Block screenshots.",
          "On tablets and in landscape, cover art can fill the player. Animated artwork now updates the mesh background across both panes.",
          "Lyrics that contain only a musical note show an instrumental break."
        ]
      },
      {
        "heading": "Buffering, Automix and Karaoke",
        "items": [
          "Settings → Playback → Smart track buffering keeps a temporary copy as you listen. It can smooth out seeks and short connection drops, including on DASH streams. It starts off and uses extra data and storage when enabled.",
          "Automix chooses between ten transition styles using tempo, key, vocals and phrase boundaries. Mixes start in the last quarter of the outgoing track. You can also mix consecutive tracks from the same album. This replaces the previous loop mix.",
          "Karaoke retries its speed check and offers vocals-only controls on supported devices that cannot run the full stem model. Existing devices are timed again once.",
          "When an add-on asks for a long wait, search and playback can move on to another source."
        ]
      },
      {
        "heading": "Home, Library and accounts",
        "items": [
          "Jump to Playlists, Albums or Artists from Library. Search, sort and switch between a list and a grid on the Playlists and Albums Show all pages. The list opens by default.",
          "Home categories use rounded buttons. From December 1 through January 6, tap the Santa hat on the Krystra Music logo for snowfall and a Christmas playlist.",
          "Added translations for the lock screen, library search and seasonal playlist.",
          "Discord Rich Presence reconnects with an updated session. Anyone signed in through an earlier build will need to sign in to Discord once more."
        ]
      },
      {
        "heading": "Lossless sources and accounts",
        "items": [
          "In Settings → Sources, enable Tidal Hi-Fi and Krystra Music Hi-Res Lossless separately. Select Lossless for Wi-Fi or mobile data to use them. Both are optional community sources. Availability and audio quality depend on the server and track.",
          "Choose a Tidal Hi-Fi server and decide whether to try backups. Krystra checks the primary first and retries failed health checks. Both sources reject incomplete FLAC headers and direct files that cannot be read.",
          "In Sources → Tidal Hi-Fi, use the built-in public client ID or enter your own to connect through the browser. Browse playlists and liked tracks. Account access and playback sources are configured separately."
        ]
      },
      {
        "heading": "Sound and playback",
        "items": [
          "Open Playback → JamesDSP to adjust output gain, compander, dynamic bass, tube saturation, multimodal EQ, graphic EQ, parametric EQ, reverb, stereo width and crossfeed.",
          "Load ViPER DDC corrections, convolution impulses and Liveprog scripts. Save presets and assign them to output devices. Bit-perfect playback bypasses these effects.",
          "Parametric EQ accepts named and numeric filters. Preamp gain works with no bands and keeps the shape of an active graphic EQ curve.",
          "The Android audio processing chain now runs in Rust with an automatic Kotlin fallback. Playback controls and the rest of the interface remain in Kotlin."
        ]
      },
      {
        "heading": "Privacy, appearance and updates",
        "items": [
          "In Your Privacy, pause listening and search history independently, keep existing records and block screenshots and screen recordings of the app.",
          "In Appearance, toggle like animations, adjust Liquid Glass intensity from 0% to 150% and preview back gestures on supported Android 14+ devices.",
          "Find the release history in Settings → Update → Changelog, even when offline.",
          "Long source names wrap on small displays. The Liquid Glass intensity label stays readable in dark mode."
        ]
      }
    ]
  },
  {
    version: 'v1.0',
    tag: 'v1.0-Private-beta',
    date: 'December 21, 2026',
    headline: 'Initial release — Local library, streaming, 8D Audio, 7-band EQ & Liquid Glass',
    groups: [
      {
        heading: 'Find and organize music',
        items: [
          'Browse Home, search YouTube Music, or filter your library by song, artist, album, and folder.',
          'Switch between list and artwork grid views. Create local playlists, save favorites, and import Spotify playlists.',
          'Set streaming quality separately for Wi-Fi and mobile data. Manage offline downloads, storage, and cache.',
          'Connect music folders over WebDAV or SMB and choose playback source priority order.',
        ],
      },
      {
        heading: 'Listen and tune',
        items: [
          'Mini player and swipe-responsive Now Playing with queue, artwork, and synced lyrics.',
          'Crossfade, loudness normalization, silence skipping, output precision, and compatible USB DAC support.',
          'Settings → Playback → Sound Effects adds 8D Audio, room reverb, playback speed, pitch, and volume limit.',
          'Seven-band equalizer (60 Hz – 14 kHz) with presets plus left/right stereo balance.',
        ],
      },
      {
        heading: 'Lyrics, motion, and Liquid Glass',
        items: [
          'Time-synced lyrics with wave motion and line selection to share as an image card or vertical story video.',
          'Liquid Glass navigation on Android 12+ with soft rim, graduated tint, touch highlight, and Performance Mode.',
          'Six offline bundled fonts: Default, Legacy, Lucida Handwriting, Segoe Script, Nunito, and Comfortaa.',
          'Reduce Animation option for instant tab changes and lyric positioning.',
        ],
      },
      {
        heading: 'Performance & leaner builds',
        items: [
          'Universal APK trimmed to 76.1 MB (down from 87.5 MB); architecture builds each cut by at least 4.3 MB.',
          'Zero-allocation case-insensitive sorting for local songs, albums, artists, and folders.',
          'Glass controls reuse outlines and tint brushes; tab indicator uses a single refraction pass.',
          'Removed Google Drive backup, Wear OS companion APK, Connect to PC, Listen Together, and background polling.',
        ],
      },
      {
        heading: 'Verified updates & launcher',
        items: [
          'In-app updater verifies file size, SHA-256 digest, package name, signing certificate, and version code.',
          'Read-only fine-grained GitHub token saved in encrypted device storage for private beta checks.',
          'Launcher uses the signature pink Krystra icon; Replay listening periods and local backup/restore remain intact.',
        ],
      },
    ],
  },
];

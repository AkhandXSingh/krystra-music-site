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

export const KRYSTRA_META = {
  name: 'Krystra Music',
  version: 'v1.1',
  tag: 'v1.1-Private-beta',
  releaseDate: 'December 28, 2026',
  minAndroid: 'Android 8.0+',
  license: 'GPL-3.0',
  developer: 'Akhand Pratap Singh',
  developerUrl: 'https://github.com/AkhandXSingh',
  repoUrl: 'https://github.com/AkhandXSingh/KrystraMusic',
  releaseUrl: 'https://github.com/AkhandXSingh/KrystraMusic/releases/tag/v1.1-Private-beta',
  issuesUrl: 'https://github.com/AkhandXSingh/KrystraMusic/issues',
  checksumsUrl:
    'https://github.com/AkhandXSingh/KrystraMusic/releases/download/v1.1-Private-beta/SHA256SUMS.txt',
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
    size: '74.5 MB',
    fileName: 'Krystra-Music-v1.1-Private-beta-universal.apk',
    bestFor: 'Works on every supported Android 8.0+ phone, tablet, or emulator. Pick this if unsure.',
    recommended: true,
    sha256: 'a6589ad9957dcafab4dd2dfa501df200509d05f963850b6d1428e594e8e2275e',
    downloadUrl:
      'https://github.com/AkhandXSingh/KrystraMusic/releases/download/v1.1-Private-beta/Krystra-Music-v1.1-Private-beta-universal.apk',
  },
  {
    id: 'arm64',
    label: 'arm64-v8a',
    arch: '64-bit ARM',
    size: '36.3 MB',
    fileName: 'Krystra-Music-v1.1-Private-beta_arm64-v8a.apk',
    bestFor: 'Best size-to-speed pick for modern Android phones and tablets made in the last 7 years.',
    sha256: '1544c82d9a8a7d68e8d36a22290bd6bb349f26ad0b86ac9275467bfd9a232eac',
    downloadUrl:
      'https://github.com/AkhandXSingh/KrystraMusic/releases/download/v1.1-Private-beta/Krystra-Music-v1.1-Private-beta_arm64-v8a.apk',
  },
  {
    id: 'armv7',
    label: 'armeabi-v7a',
    arch: '32-bit ARM',
    size: '30.0 MB',
    fileName: 'Krystra-Music-v1.1-Private-beta_armeabi-v7a.apk',
    bestFor: 'Smallest download tailored for older 32-bit ARM Android phones and lightweight hardware.',
    sha256: '852bbe1c723d85ce4feb0031d0da0aa8e290f0650bb50ef0f91e058c82496fe1',
    downloadUrl:
      'https://github.com/AkhandXSingh/KrystraMusic/releases/download/v1.1-Private-beta/Krystra-Music-v1.1-Private-beta_armeabi-v7a.apk',
  },
  {
    id: 'x86_64',
    label: 'x86_64',
    arch: '64-bit Intel/AMD',
    size: '38.7 MB',
    fileName: 'Krystra-Music-v1.1-Private-beta_x86_64.apk',
    bestFor: 'Built for Android emulators, Chromebooks, and Intel/AMD-based Android tablets.',
    sha256: '76fb75b2254247bf6d1f29aefb02db79ce4b8df126e929795b4491e942141546',
    downloadUrl:
      'https://github.com/AkhandXSingh/KrystraMusic/releases/download/v1.1-Private-beta/Krystra-Music-v1.1-Private-beta_x86_64.apk',
  },
];

export const ACCENT_MOODS: AccentMood[] = [
  {
    id: 'sakura',
    name: 'Krystra Pink',
    accent: '#ff85bd',
    hot: '#ff2e93',
    description: 'The signature Krystra glow',
  },
  {
    id: 'rose',
    name: 'Rose Pulse',
    accent: '#ff5ea8',
    hot: '#ff1f6d',
    description: 'High-energy neon magenta',
  },
  {
    id: 'violet',
    name: 'Velvet Violet',
    accent: '#c09bff',
    hot: '#8f5dff',
    description: 'Late-night synthwave tint',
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
    id: 'legacy',
    name: 'Legacy',
    description: 'Tighter classic type',
    cssFamily: '"Space Grotesk", system-ui, sans-serif',
    fontWeight: 700,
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
    description: 'Browse liked tracks and playlists after signing in with a registered public client ID. Pick playback sources separately.',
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
    description: 'Follow each lyric line in real time with a gentle wave animation as the song progresses.',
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
    title: 'Six Offline Font Styles',
    description: 'Switch between Default, Legacy, Lucida Handwriting, Segoe Script, Nunito, and Comfortaa offline.',
    category: 'Lyrics & Design',
    iconName: 'type',
  },
  {
    title: 'Performance & Reduce Motion',
    description: 'Skip heavy lens effects in Performance Mode or enable Reduce Animation for instant snaps.',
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

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    "id": "v11-sources",
    "title": "Lossless sources",
    "category": "Playback",
    "caption": "Set the order for Tidal Hi-Fi and Krystra Music Hi-Res Lossless.",
    "image": "/images/v11-sources.png",
    "alt": "Krystra Music on Android 15. Set the order for Tidal Hi-Fi and Krystra Music Hi-Res Lossless."
  },
  {
    "id": "v11-jamesdsp",
    "title": "JamesDSP",
    "category": "Sound",
    "caption": "Choose effects and equalizers, then save the sound as a preset.",
    "image": "/images/v11-jamesdsp.png",
    "alt": "Krystra Music on Android 15. Choose effects and equalizers, then save the sound as a preset."
  },
  {
    "id": "v11-parametric-eq",
    "title": "Parametric EQ",
    "category": "Sound",
    "caption": "Adjust preamp gain and individual bands or import an EqualizerAPO profile.",
    "image": "/images/v11-parametric-eq.png",
    "alt": "Krystra Music on Android 15. Adjust preamp gain and individual bands or import an EqualizerAPO profile."
  },
  {
    "id": "v11-privacy",
    "title": "Your Privacy",
    "category": "System",
    "caption": "Pause listening or search history independently and block screenshots.",
    "image": "/images/v11-privacy.png",
    "alt": "Krystra Music on Android 15. Pause listening or search history independently and block screenshots."
  },
  {
    "id": "v11-glass-intensity",
    "title": "Glass intensity",
    "category": "Design",
    "caption": "Adjust the strength of Liquid Glass from 0% to 150%.",
    "image": "/images/v11-glass-intensity.png",
    "alt": "Krystra Music on Android 15. Adjust the strength of Liquid Glass from 0% to 150%."
  },
  {
    "id": "v11-dynamic-bass",
    "title": "Dynamic bass boost",
    "category": "Sound",
    "caption": "Set the maximum gain for dynamic bass boost.",
    "image": "/images/v11-dynamic-bass.png",
    "alt": "Krystra Music on Android 15. Set the maximum gain for dynamic bass boost."
  },
  {
    "id": "v11-tidal",
    "title": "TIDAL account",
    "category": "Library",
    "caption": "Connect a TIDAL library through a browser with a registered public client ID.",
    "image": "/images/v11-tidal.png",
    "alt": "Krystra Music on Android 15. Connect a TIDAL library through a browser with a registered public client ID."
  },
  {
    "id": "v11-heart",
    "title": "Like animation",
    "category": "Player",
    "caption": "See the heart animation when you like a track in the player.",
    "image": "/images/v11-heart.png",
    "alt": "Krystra Music on Android 15. See the heart animation when you like a track in the player."
  },
  {
    id: 'player',
    title: 'Now Playing',
    category: 'Player',
    caption: 'Swipe-responsive player tinted directly from the track cover with quick access to lyrics, queue, and cast.',
    image: '/images/player.png',
    alt: 'Krystra Music Now Playing screen playing After the Rain',
  },
  {
    id: 'eightd',
    title: '8D Audio Radar',
    category: 'Sound',
    caption: 'Circular stereo rotation visualizer with Chill, Balanced, and Extreme presets plus speed, depth, and reverb.',
    image: '/images/eightd.png',
    alt: 'Krystra Music 8D Audio Sound Effects screen',
  },
  {
    id: 'eq',
    title: '7-Band Equalizer',
    category: 'Sound',
    caption: 'Dynamic and Manual EQ from 60 Hz to 14 kHz with instant preset switching and L/R stereo balance.',
    image: '/images/eq-curve.png',
    alt: 'Krystra Music 7-band equalizer screen with Electronic preset',
  },
  {
    id: 'reverb',
    title: 'Reverb & Speed',
    category: 'Sound',
    caption: 'Acoustic room simulation (Room, Studio, Bathroom, Plate, Concert) paired with Slowed + Reverb and Nightcore.',
    image: '/images/reverb.png',
    alt: 'Krystra Music Reverb and Speed & Pitch controls',
  },
  {
    id: 'synced',
    title: 'Synchronized Lyrics',
    category: 'Lyrics',
    caption: 'Time-synced lines glow as they play over an artwork-tinted backdrop with one-tap sharing.',
    image: '/images/synced.png',
    alt: 'Krystra Music synchronized lyrics view',
  },
  {
    id: 'card-flat',
    title: 'Lyric Share Card',
    category: 'Lyrics',
    caption: 'Pick your favorite lines and export them as a crisp cover-matched image card with optional watermark.',
    image: '/images/card-flat.png',
    alt: 'Krystra Music lyric share card creator',
  },
  {
    id: 'card-story',
    title: 'Vertical Story Card',
    category: 'Lyrics',
    caption: 'Convert any selected verse into a vertical story layout ready for sharing in seconds.',
    image: '/images/card-story.png',
    alt: 'Krystra Music vertical lyric story card',
  },
  {
    id: 'album',
    title: 'Local Album View',
    category: 'Library',
    caption: 'Deep plum artwork gradients, quick Play and Shuffle pills, and clean tracklists for offline albums.',
    image: '/images/album-local.png',
    alt: 'Krystra Music local album view for City Lights',
  },
  {
    id: 'local',
    title: 'Local Library Hub',
    category: 'Library',
    caption: 'Jump between Songs, Artists, Albums, Playlists, and Folders without signing in to any account.',
    image: '/images/local-albums.png',
    alt: 'Krystra Music local music library tabs',
  },
  {
    id: 'appearance',
    title: 'Liquid Glass & Motion',
    category: 'Design',
    caption: 'Fine-tune System/Light/Dark themes, Liquid Glass refraction, progressive blur, and Reduce Animation.',
    image: '/images/appearance.png',
    alt: 'Krystra Music Appearance settings showing Liquid Glass toggle',
  },
  {
    id: 'fonts',
    title: 'Offline Font Switcher',
    category: 'Design',
    caption: 'Preview all six bundled fonts offline—Default, Legacy, Lucida Handwriting, Segoe Script, Nunito, and Comfortaa.',
    image: '/images/fonts.png',
    alt: 'Krystra Music offline Font selector',
  },
  {
    id: 'comfortaa-player',
    title: 'Comfortaa Theme',
    category: 'Design',
    caption: 'Now Playing styled in Comfortaa showing how typography shifts the mood across the entire player.',
    image: '/images/player-comfortaa.png',
    alt: 'Krystra Music Now Playing with Comfortaa font enabled',
  },
  {
    id: 'replay',
    title: 'Replay History',
    category: 'Library',
    caption: 'Track your listening patterns across Weekly, Monthly, Yearly, and Lifetime windows—kept locally.',
    image: '/images/replay.png',
    alt: 'Krystra Music Replay history periods',
  },
  {
    id: 'update',
    title: 'In-App GitHub Updater',
    category: 'System',
    caption: 'Connect a read-only GitHub token to check private beta releases with full SHA-256 and signature verification.',
    image: '/images/update.png',
    alt: 'Krystra Music in-app Update settings screen',
  },
  {
    id: 'sections',
    title: 'Clean Settings Hub',
    category: 'System',
    caption: 'Every control organized logically from Downloads and Playback to Storage, Backup, and Language.',
    image: '/images/sections.png',
    alt: 'Krystra Music Settings overview screen',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Do I need to sign in to use Krystra Music?',
    a: 'No. To listen right away without an account, open Library → Local music and allow audio file access. Signing in is only needed if you want to browse YouTube Music recommendations or connect personal playlists.',
  },
  {
    q: 'Can I install v1.1 over v1.0?',
    a: 'Android requires a fresh install because v1.1 uses a new signing key. In v1.0, go to Settings → Backup and Restore → Export data. Save and check the JSON file outside the app before uninstalling. Keep separate copies of your downloads. Install v1.1, use Import data to restore settings and listening history, then sign in again.',
  },
  {
    q: 'What changed in v1.1?',
    a: 'Version 1.1 adds JamesDSP, Tidal Hi-Fi, Krystra Music Hi-Res Lossless and privacy controls. The new sources are optional and depend on your server, network and audio setup.',
  },
  {
    q: 'Which APK file should I download?',
    a: 'Choose Universal if you are unsure. Most recent phones and tablets use arm64-v8a. Older 32-bit ARM devices use armeabi-v7a. Choose x86_64 for compatible emulators and Intel or AMD devices.',
  },
  {
    q: 'Why does the download link ask me to sign in to GitHub?',
    a: 'Krystra Music is currently distributed as a Private Beta inside the AkhandXSingh/KrystraMusic GitHub repository. Only GitHub accounts with access to that repository can download the APKs or connect a read-only fine-grained token inside Settings → Update.',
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
    "version": "v1.1",
    "tag": "v1.1-Private-beta",
    "date": "December 28, 2026",
    "isLatest": true,
    "headline": "Lossless sources, JamesDSP, a Rust audio engine and new privacy controls",
    "groups": [
      {
        "heading": "Moving from v1.0",
        "items": [
          "Android requires a fresh install because v1.1 uses a new signing key. In v1.0, go to Settings → Backup and Restore → Export data. Save and check the JSON file outside the app before uninstalling. Keep separate copies of your downloads. Install v1.1, use Import data to restore settings and listening history, then sign in again."
        ]
      },
      {
        "heading": "Lossless sources and accounts",
        "items": [
          "In Settings → Sources, enable Tidal Hi-Fi and Krystra Music Hi-Res Lossless separately. Select Lossless for Wi-Fi or mobile data to use them. Both are optional community sources. Availability and audio quality depend on the server and track.",
          "Choose a Tidal Hi-Fi server and decide whether to try backups. Krystra checks the primary first and retries failed health checks. Both sources reject incomplete FLAC headers and direct files that cannot be read.",
          "In Account & integrations, enter a registered public TIDAL client ID to connect through the browser. Browse playlists and liked tracks. Account access and playback sources are configured separately."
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

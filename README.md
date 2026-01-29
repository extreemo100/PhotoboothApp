# Photobooth App - React Native

A high-resolution photobooth app with animated character overlays, built with React Native.

## Features

- 📷 **High-resolution camera** - Up to 4K capture (vs 720p-1080p in browser)
- 🎭 **Animated overlays** - WebM videos with alpha transparency
- 👆 **Drag & resize** - Interactive overlay positioning
- 📐 **Multiple formats** - Portrait (9:16), Landscape (16:9), Square (1:1)
- 🔄 **Front/back camera** - Easy switching
- 📸 **Photo capture** - High-quality still photos
- 🎬 **Video recording** - 10-second recordings with overlay

## Prerequisites

Before you begin, ensure you have:

- **Node.js** 18+ installed
- **Java JDK** 17 (for Android builds)
- **Android Studio** with:
  - Android SDK 34
  - Android SDK Build-Tools 34
  - NDK 25.1.8937393
- **An Android phone** with USB debugging enabled

## Quick Start

### 1. Clone/Download the Project

```bash
cd PhotoboothApp
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Add Your Overlay Videos

Copy your WebM files to the Android assets folder:

```bash
# Create assets folder if it doesn't exist
mkdir -p android/app/src/main/assets

# Copy your WebM files
cp /path/to/gojo1.webm android/app/src/main/assets/
cp /path/to/luffy2.webm android/app/src/main/assets/
# ... etc for all overlay videos
```

### 4. Connect Your Phone

1. Enable **Developer Options** on your phone:
   - Go to Settings → About Phone
   - Tap "Build Number" 7 times

2. Enable **USB Debugging**:
   - Go to Settings → Developer Options
   - Enable "USB Debugging"

3. Connect via USB and accept the debugging prompt

4. Verify connection:
```bash
adb devices
# Should show your device
```

### 5. Run the App

```bash
# Start Metro bundler
npm start

# In another terminal, run on Android
npm run android
```

Or run directly:
```bash
npx react-native run-android
```

## Building an APK

### Debug APK (for testing)

```bash
cd android
./gradlew assembleDebug
```

APK location: `android/app/build/outputs/apk/debug/app-debug.apk`

### Release APK (for sharing)

1. First, generate a signing key (one-time):
```bash
keytool -genkeypair -v -storetype PKCS12 \
  -keystore android/app/release.keystore \
  -alias photobooth \
  -keyalg RSA -keysize 2048 -validity 10000
```

2. Update `android/app/build.gradle` with your keystore details

3. Build:
```bash
cd android
./gradlew assembleRelease
```

APK location: `android/app/build/outputs/apk/release/app-release.apk`

## Project Structure

```
PhotoboothApp/
├── src/
│   ├── App.tsx                 # Main app component
│   ├── types.ts                # TypeScript types & overlay config
│   ├── components/
│   │   ├── CameraView.tsx      # Camera + overlay display
│   │   ├── DraggableOverlay.tsx # Gesture handling
│   │   ├── OverlaySelector.tsx  # Character buttons
│   │   ├── ControlPanel.tsx     # Photo/video controls
│   │   ├── FormatSelector.tsx   # Aspect ratio picker
│   │   └── RecordingIndicator.tsx
│   ├── hooks/
│   │   ├── useCamera.ts        # Camera logic
│   │   └── useOverlay.ts       # Overlay state
│   └── utils/
│       └── compositor.ts       # FFmpeg compositing
├── android/
│   └── app/
│       └── src/main/
│           ├── assets/         # Put WebM files here!
│           └── AndroidManifest.xml
└── package.json
```

## Adding New Overlays

1. Add your WebM file to `android/app/src/main/assets/`

2. Update `src/types.ts`:
```typescript
export const OVERLAYS: OverlayConfig[] = [
  // ... existing overlays
  {
    id: 'newcharacter',
    name: 'New Character',
    source: {
      android: {uri: 'asset:/newcharacter.webm'},
      ios: require('./assets/overlays/ios/newcharacter.mov'),
    },
  },
];
```

3. Rebuild the app

## Troubleshooting

### Camera not working

1. Check permissions in Settings → Apps → Photobooth → Permissions
2. Make sure another app isn't using the camera

### Video overlay not showing

1. Verify WebM file is in `android/app/src/main/assets/`
2. Check the filename matches exactly (case-sensitive)
3. Ensure WebM has VP8/VP9 codec with alpha channel

### Build errors

```bash
# Clean and rebuild
cd android
./gradlew clean
cd ..
npm start --reset-cache
npm run android
```

### Metro bundler issues

```bash
# Clear cache
npx react-native start --reset-cache
```

## Camera Resolution Comparison

| Device | Browser (Web) | React Native |
|--------|---------------|--------------|
| Pixel 7 | 1280×720 | 3840×2160 |
| Samsung S24 | 1920×1080 | 3840×2160 |
| iPhone 15 Pro | 1280×720 | 3840×2160* |

*iOS requires additional setup

## Dependencies

- `react-native-vision-camera` - High-performance camera
- `react-native-reanimated` - Smooth animations
- `react-native-gesture-handler` - Drag/pinch gestures
- `react-native-video` - Video overlay playback
- `ffmpeg-kit-react-native` - Video compositing
- `@react-native-camera-roll/camera-roll` - Save to gallery

## Known Limitations

1. **Video compositing delay** - After recording, there's a few seconds of processing to merge the overlay
2. **iOS WebM** - iOS doesn't support WebM natively; you'd need HEVC with alpha (.mov files)
3. **Large overlays** - Many overlay videos will increase APK size

## License

MIT

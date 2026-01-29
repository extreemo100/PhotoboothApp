# iOS Overlay Assets

Place your HEVC with alpha (.mov) files here for iOS support.

## Converting WebM to HEVC with Alpha

Use FFmpeg to convert:

```bash
ffmpeg -i input.webm -c:v hevc_videotoolbox -allow_sw 1 -alpha_quality 0.75 -vtag hvc1 output.mov
```

Or use After Effects / Apple Compressor for best quality.

## File naming

Name files to match the Android WebM files:
- gojo1.mov
- luffy2.mov
- batman2.mov
- etc.

import {Platform} from 'react-native';
import RNFS from 'react-native-fs';

import {OverlayConfig, Position, FormatConfig} from '../types';

/**
 * Placeholder for photo compositing - returns original photo
 * FFmpeg removed to fix build issues
 */
export async function compositePhoto(
  photoPath: string,
  overlay: OverlayConfig | null,
  position: Position,
  scale: number,
  formatConfig: FormatConfig,
): Promise<string> {
  // Return original photo without overlay compositing
  console.log('Photo saved without overlay compositing (FFmpeg not installed)');
  return photoPath;
}

/**
 * Placeholder for video compositing - returns original video
 * FFmpeg removed to fix build issues
 */
export async function compositeVideo(
  videoPath: string,
  overlay: OverlayConfig | null,
  position: Position,
  scale: number,
  formatConfig: FormatConfig,
): Promise<string> {
  // Return original video without overlay compositing
  console.log('Video saved without overlay compositing (FFmpeg not installed)');
  return videoPath;
}

/**
 * Placeholder for asset preparation
 */
export async function prepareOverlayAssets(): Promise<void> {
  console.log('Asset preparation skipped (FFmpeg not installed)');
}
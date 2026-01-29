import React, {useMemo} from 'react';
import {StyleSheet, View, Dimensions, Platform} from 'react-native';
import {Camera, CameraDevice, CameraProps} from 'react-native-vision-camera';
import Animated, {
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import Video from 'react-native-video';

import {DraggableOverlay} from './DraggableOverlay';
import {RecordingIndicator} from './RecordingIndicator';
import {OverlayConfig, FormatType, FORMAT_CONFIGS, Position} from '../types';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

interface CameraViewProps {
  cameraRef: React.RefObject<Camera>;
  device: CameraDevice;
  format: CameraProps['format'];
  isActive: boolean;
  activeOverlay: OverlayConfig | null;
  overlayPosition: Position;
  overlayScale: number;
  onPositionChange: (position: Position) => void;
  onScaleChange: (scale: number) => void;
  outputFormat: FormatType;
  isRecording: boolean;
}

export function CameraView({
  cameraRef,
  device,
  format,
  isActive,
  activeOverlay,
  overlayPosition,
  overlayScale,
  onPositionChange,
  onScaleChange,
  outputFormat,
  isRecording,
}: CameraViewProps): React.JSX.Element {
  // Calculate camera preview dimensions to match output format
  const previewDimensions = useMemo(() => {
    const formatConfig = FORMAT_CONFIGS[outputFormat];
    const aspectRatio = formatConfig.aspectRatio;

    let width: number;
    let height: number;

    if (aspectRatio < 1) {
      // Portrait - fit to height
      height = SCREEN_HEIGHT * 0.85;
      width = height * aspectRatio;
    } else if (aspectRatio > 1) {
      // Landscape - fit to width
      width = SCREEN_WIDTH * 0.95;
      height = width / aspectRatio;
    } else {
      // Square - fit smaller dimension
      const size = Math.min(SCREEN_WIDTH, SCREEN_HEIGHT) * 0.85;
      width = size;
      height = size;
    }

    return {width, height};
  }, [outputFormat]);

  // Get overlay video source based on platform
 	const overlaySource = useMemo(() => {
 	 if (!activeOverlay) return null;
  	return activeOverlay.source;
	}, [activeOverlay]);

  return (
    <View style={styles.container}>
      {/* Camera Preview Container */}
      <View
        style={[
          styles.cameraContainer,
          {
            width: previewDimensions.width,
            height: previewDimensions.height,
          },
        ]}>
        {/* Camera Feed */}
        <Camera
          ref={cameraRef}
          style={StyleSheet.absoluteFill}
          device={device}
          format={format}
          isActive={isActive}
          photo={true}
          video={true}
          audio={false}
          orientation="portrait"
          resizeMode="cover"
        />

        {/* Draggable Video Overlay */}
        {activeOverlay && overlaySource && (
          <DraggableOverlay
            position={overlayPosition}
            scale={overlayScale}
            onPositionChange={onPositionChange}
            onScaleChange={onScaleChange}
            containerWidth={previewDimensions.width}
            containerHeight={previewDimensions.height}>
            <Video
              source={overlaySource}
              style={styles.overlayVideo}
              repeat={true}
              muted={true}
              paused={false}
              resizeMode="contain"
              playInBackground={false}
              playWhenInactive={false}
            />
          </DraggableOverlay>
        )}

        {/* Recording Indicator */}
        {isRecording && <RecordingIndicator />}

        {/* Format Indicator */}
        <View style={styles.formatIndicator}>
          <Animated.Text style={styles.formatText}>
            {FORMAT_CONFIGS[outputFormat].width} × {FORMAT_CONFIGS[outputFormat].height}
          </Animated.Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
  },
  cameraContainer: {
    overflow: 'hidden',
    borderRadius: 12,
    backgroundColor: 'black',
  },
  overlayVideo: {
    width: '100%',
    height: '100%',
  },
  formatIndicator: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    backgroundColor: 'rgba(0, 100, 255, 0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  formatText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
});

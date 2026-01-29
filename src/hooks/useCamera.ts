import {useRef, useState, useMemo, useCallback} from 'react';
import {Alert} from 'react-native';
import {
  Camera,
  useCameraDevice,
  useCameraFormat,
  VideoFile,
  PhotoFile,
} from 'react-native-vision-camera';
import {CameraRoll} from '@react-native-camera-roll/camera-roll';
import RNFS from 'react-native-fs';

import {FormatType, FORMAT_CONFIGS, CameraPositionType, OverlayConfig, Position} from '../types';
import {compositePhoto, compositeVideo} from '../utils/compositor';

const RECORDING_DURATION = 10000; // 10 seconds

export function useCamera(outputFormat: FormatType) {
  const cameraRef = useRef<Camera>(null);
  const [cameraPosition, setCameraPosition] = useState<CameraPositionType>('front');
  const [isRecording, setIsRecording] = useState(false);
  const recordingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Get camera device
  const device = useCameraDevice(cameraPosition);

  // Get best format for the chosen output
  const formatConfig = FORMAT_CONFIGS[outputFormat];
  
  const cameraFormat = useCameraFormat(device, [
    // Prioritize video resolution
    {videoResolution: {width: 1920, height: 1080}},
    // Then photo resolution
    {photoResolution: {width: 1920, height: 1080}},
    // Prefer 30fps
    {fps: 30},
  ]);

  // Log actual format being used
  useMemo(() => {
    if (cameraFormat) {
      console.log('Camera format:', {
        video: `${cameraFormat.videoWidth}x${cameraFormat.videoHeight}`,
        photo: `${cameraFormat.photoWidth}x${cameraFormat.photoHeight}`,
        fps: cameraFormat.maxFps,
      });
    }
  }, [cameraFormat]);

  // Toggle between front and back camera
  const toggleCamera = useCallback(() => {
    setCameraPosition(prev => (prev === 'front' ? 'back' : 'front'));
  }, []);

  // Take photo with overlay compositing
  const takePhoto = useCallback(
    async (
      overlay: OverlayConfig | null,
      overlayPosition: Position,
      overlayScale: number,
    ) => {
      if (!cameraRef.current) {
        Alert.alert('Error', 'Camera not ready');
        return;
      }

      try {
        // Capture photo
        const photo: PhotoFile = await cameraRef.current.takePhoto({
          qualityPrioritization: 'quality',
          flash: 'off',
        });

        console.log('Photo captured:', {
          path: photo.path,
          width: photo.width,
          height: photo.height,
        });

        let finalPath = photo.path;

        // Composite overlay if active
        if (overlay) {
          finalPath = await compositePhoto(
            photo.path,
            overlay,
            overlayPosition,
            overlayScale,
            formatConfig,
          );
        }

        // Save to camera roll
        await CameraRoll.save(`file://${finalPath}`, {type: 'photo'});
        
        Alert.alert('Success', `Photo saved! (${photo.width}x${photo.height})`);

        // Clean up temp file if composited
        if (finalPath !== photo.path) {
          await RNFS.unlink(finalPath).catch(() => {});
        }
      } catch (error) {
        console.error('Photo capture error:', error);
        Alert.alert('Error', 'Failed to take photo');
      }
    },
    [formatConfig],
  );

  // Start video recording
  const startRecording = useCallback(
    async (
      overlay: OverlayConfig | null,
      overlayPosition: Position,
      overlayScale: number,
    ) => {
      if (!cameraRef.current || isRecording) {
        return;
      }

      try {
        setIsRecording(true);

        cameraRef.current.startRecording({
          onRecordingFinished: async (video: VideoFile) => {
            console.log('Video recorded:', {
              path: video.path,
              duration: video.duration,
            });

            let finalPath = video.path;

            // Composite overlay if active
            if (overlay) {
              try {
                finalPath = await compositeVideo(
                  video.path,
                  overlay,
                  overlayPosition,
                  overlayScale,
                  formatConfig,
                );
              } catch (compositeError) {
                console.error('Video composite error:', compositeError);
                // Fall back to original video
              }
            }

            // Save to camera roll
            try {
              await CameraRoll.save(`file://${finalPath}`, {type: 'video'});
              Alert.alert('Success', 'Video saved!');
            } catch (saveError) {
              console.error('Save error:', saveError);
              Alert.alert('Error', 'Failed to save video');
            }

            // Clean up
            if (finalPath !== video.path) {
              await RNFS.unlink(finalPath).catch(() => {});
            }

            setIsRecording(false);
          },
          onRecordingError: error => {
            console.error('Recording error:', error);
            Alert.alert('Error', 'Recording failed');
            setIsRecording(false);
          },
        });

        // Auto-stop after duration
        recordingTimeoutRef.current = setTimeout(() => {
          stopRecording();
        }, RECORDING_DURATION);
      } catch (error) {
        console.error('Start recording error:', error);
        setIsRecording(false);
      }
    },
    [isRecording, formatConfig],
  );

  // Stop video recording
  const stopRecording = useCallback(async () => {
    if (recordingTimeoutRef.current) {
      clearTimeout(recordingTimeoutRef.current);
      recordingTimeoutRef.current = null;
    }

    if (cameraRef.current && isRecording) {
      await cameraRef.current.stopRecording();
    }
  }, [isRecording]);

  return {
    cameraRef,
    device,
    cameraFormat,
    isActive: true,
    cameraPosition,
    toggleCamera,
    takePhoto,
    startRecording,
    stopRecording,
    isRecording,
  };
}

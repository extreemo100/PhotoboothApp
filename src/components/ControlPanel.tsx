import React from 'react';
import {StyleSheet, View, Text, TouchableOpacity} from 'react-native';

import {CameraPositionType} from '../types';

interface ControlPanelProps {
  onTakePhoto: () => void;
  onStartRecording: () => void;
  onStopRecording: () => void;
  onToggleCamera: () => void;
  isRecording: boolean;
  cameraPosition: CameraPositionType;
}

export function ControlPanel({
  onTakePhoto,
  onStartRecording,
  onStopRecording,
  onToggleCamera,
  isRecording,
  cameraPosition,
}: ControlPanelProps): React.JSX.Element {
  return (
    <View style={styles.container}>
      {/* Switch Camera Button */}
      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={onToggleCamera}
        disabled={isRecording}
        activeOpacity={0.7}>
        <Text style={styles.secondaryButtonText}>
          {cameraPosition === 'front' ? '📷 Back' : '🤳 Front'}
        </Text>
      </TouchableOpacity>

      {/* Photo Button */}
      <TouchableOpacity
        style={[styles.mainButton, styles.photoButton]}
        onPress={onTakePhoto}
        disabled={isRecording}
        activeOpacity={0.7}>
        <View style={styles.photoButtonInner} />
      </TouchableOpacity>

      {/* Record Button */}
      <TouchableOpacity
        style={[
          styles.mainButton,
          styles.recordButton,
          isRecording && styles.recordingActive,
        ]}
        onPress={isRecording ? onStopRecording : onStartRecording}
        activeOpacity={0.7}>
        {isRecording ? (
          <View style={styles.stopIcon} />
        ) : (
          <View style={styles.recordIcon} />
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 30,
    paddingHorizontal: 20,
  },
  mainButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  photoButton: {
    backgroundColor: 'white',
    borderWidth: 4,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  photoButtonInner: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#ddd',
  },
  recordButton: {
    backgroundColor: '#ff4444',
    borderWidth: 4,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  recordingActive: {
    backgroundColor: '#cc0000',
    borderColor: 'white',
  },
  recordIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'white',
  },
  stopIcon: {
    width: 24,
    height: 24,
    borderRadius: 4,
    backgroundColor: 'white',
  },
  secondaryButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 25,
  },
  secondaryButtonText: {
    color: '#333',
    fontSize: 14,
    fontWeight: '600',
  },
});

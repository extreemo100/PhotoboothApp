import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import {OVERLAYS, OverlayConfig} from '../types';

interface OverlaySelectorProps {
  activeOverlay: OverlayConfig | null;
  onSelectOverlay: (overlay: OverlayConfig | null) => void;
  onResetOverlay: () => void;
}

export function OverlaySelector({
  activeOverlay,
  onSelectOverlay,
  onResetOverlay,
}: OverlaySelectorProps): React.JSX.Element {
  const handlePress = (overlay: OverlayConfig) => {
    if (activeOverlay?.id === overlay.id) {
      // Toggle off if already selected
      onSelectOverlay(null);
    } else {
      // Select new overlay and reset position
      onResetOverlay();
      onSelectOverlay(overlay);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {OVERLAYS.map(overlay => (
          <TouchableOpacity
            key={overlay.id}
            style={[
              styles.button,
              activeOverlay?.id === overlay.id && styles.buttonActive,
            ]}
            onPress={() => handlePress(overlay)}
            activeOpacity={0.7}>
            <Text
              style={[
                styles.buttonText,
                activeOverlay?.id === overlay.id && styles.buttonTextActive,
              ]}
              numberOfLines={1}>
              {overlay.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 100,
    right: 10,
    width: 90,
    maxHeight: '60%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 10,
    padding: 5,
  },
  scrollContent: {
    gap: 5,
  },
  button: {
    backgroundColor: 'rgba(100, 100, 255, 0.8)',
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonActive: {
    backgroundColor: 'rgba(0, 200, 100, 0.9)',
    shadowColor: '#00FF64',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 11,
    fontWeight: '600',
  },
  buttonTextActive: {
    fontWeight: '700',
  },
});

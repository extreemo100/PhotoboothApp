import React from 'react';
import {StyleSheet, View, Text, TouchableOpacity} from 'react-native';

import {FormatType} from '../types';

interface FormatSelectorProps {
  currentFormat: FormatType;
  onFormatChange: (format: FormatType) => void;
}

const FORMATS: {key: FormatType; label: string; icon: string}[] = [
  {key: 'portrait', label: '9:16', icon: '📱'},
  {key: 'landscape', label: '16:9', icon: '🖥️'},
  {key: 'square', label: '1:1', icon: '⬜'},
];

export function FormatSelector({
  currentFormat,
  onFormatChange,
}: FormatSelectorProps): React.JSX.Element {
  return (
    <View style={styles.container}>
      {FORMATS.map(format => (
        <TouchableOpacity
          key={format.key}
          style={[
            styles.button,
            currentFormat === format.key && styles.buttonActive,
          ]}
          onPress={() => onFormatChange(format.key)}
          activeOpacity={0.7}>
          <Text style={styles.icon}>{format.icon}</Text>
          <Text
            style={[
              styles.label,
              currentFormat === format.key && styles.labelActive,
            ]}>
            {format.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 10,
    left: 10,
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 8,
    padding: 4,
    gap: 4,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    gap: 4,
  },
  buttonActive: {
    backgroundColor: 'rgba(0, 200, 100, 0.8)',
  },
  icon: {
    fontSize: 14,
  },
  label: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    fontWeight: '500',
  },
  labelActive: {
    color: 'white',
    fontWeight: '700',
  },
});

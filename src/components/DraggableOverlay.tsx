import React, {ReactNode} from 'react';
import {StyleSheet} from 'react-native';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';

import {Position} from '../types';

interface DraggableOverlayProps {
  position: Position;
  scale: number;
  onPositionChange: (position: Position) => void;
  onScaleChange: (scale: number) => void;
  containerWidth: number;
  containerHeight: number;
  children: ReactNode;
}

const MIN_SCALE = 0.3;
const MAX_SCALE = 3.0;
const OVERLAY_BASE_WIDTH = 150;
const OVERLAY_BASE_HEIGHT = 200;

export function DraggableOverlay({
  position,
  scale,
  onPositionChange,
  onScaleChange,
  containerWidth,
  containerHeight,
  children,
}: DraggableOverlayProps): React.JSX.Element {
  // Shared values for animations
  const translateX = useSharedValue(position.x);
  const translateY = useSharedValue(position.y);
  const currentScale = useSharedValue(scale);

  // Context values to track gesture start
  const contextX = useSharedValue(0);
  const contextY = useSharedValue(0);
  const contextScale = useSharedValue(1);

  // Update position callback (runs on JS thread)
  const updatePosition = (x: number, y: number) => {
    onPositionChange({x, y});
  };

  // Update scale callback (runs on JS thread)
  const updateScale = (newScale: number) => {
    onScaleChange(newScale);
  };

  // Pan gesture for dragging
  const panGesture = Gesture.Pan()
    .onStart(() => {
      contextX.value = translateX.value;
      contextY.value = translateY.value;
    })
    .onUpdate(event => {
      translateX.value = contextX.value + event.translationX;
      translateY.value = contextY.value + event.translationY;
    })
    .onEnd(() => {
      // Clamp position within container bounds
      const overlayWidth = OVERLAY_BASE_WIDTH * currentScale.value;
      const overlayHeight = OVERLAY_BASE_HEIGHT * currentScale.value;
      
      const minX = -containerWidth / 2 + overlayWidth / 2;
      const maxX = containerWidth / 2 - overlayWidth / 2;
      const minY = -containerHeight / 2 + overlayHeight / 2;
      const maxY = containerHeight / 2 - overlayHeight / 2;

      const clampedX = Math.max(minX, Math.min(maxX, translateX.value));
      const clampedY = Math.max(minY, Math.min(maxY, translateY.value));

      translateX.value = withSpring(clampedX, {damping: 15});
      translateY.value = withSpring(clampedY, {damping: 15});

      runOnJS(updatePosition)(clampedX, clampedY);
    });

  // Pinch gesture for scaling
  const pinchGesture = Gesture.Pinch()
    .onStart(() => {
      contextScale.value = currentScale.value;
    })
    .onUpdate(event => {
      const newScale = contextScale.value * event.scale;
      currentScale.value = Math.max(MIN_SCALE, Math.min(MAX_SCALE, newScale));
    })
    .onEnd(() => {
      runOnJS(updateScale)(currentScale.value);
    });

  // Combine gestures
  const composedGesture = Gesture.Simultaneous(panGesture, pinchGesture);

  // Animated style
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {translateX: translateX.value},
      {translateY: translateY.value},
      {scale: currentScale.value},
    ],
  }));

  return (
    <GestureDetector gesture={composedGesture}>
      <Animated.View
        style={[
          styles.overlay,
          {
            width: OVERLAY_BASE_WIDTH,
            height: OVERLAY_BASE_HEIGHT,
          },
          animatedStyle,
        ]}>
        {children}
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginLeft: -OVERLAY_BASE_WIDTH / 2,
    marginTop: -OVERLAY_BASE_HEIGHT / 2,
  },
});

import React, {useState} from 'react';
import {StyleSheet, View, Text, TouchableOpacity, Dimensions} from 'react-native';
import {Canvas, Image, useVideo} from '@shopify/react-native-skia';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';
import {GestureHandlerRootView, Gesture, GestureDetector} from 'react-native-gesture-handler';
import {Camera, useCameraDevice, useCameraPermission} from 'react-native-vision-camera';
import {useSharedValue, useDerivedValue} from 'react-native-reanimated';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');
const OVERLAY_WIDTH = 150;
const OVERLAY_HEIGHT = 200;

export default function App(): React.JSX.Element {
  const {hasPermission, requestPermission} = useCameraPermission();
  const device = useCameraDevice('back');
  const [cameraReady, setCameraReady] = useState(false);

  // Overlay position and scale
  const overlayX = useSharedValue(SCREEN_WIDTH / 2);
  const overlayY = useSharedValue(SCREEN_HEIGHT / 2);
  const overlayScale = useSharedValue(1);
  const savedScale = useSharedValue(1);

  // Load WebM video
  const video = useVideo(
    require('../android/app/src/main/assets/gojo1.webm'),
    {
      looping: true,
    }
  );

  // Derived values for position and size
  const overlayLeft = useDerivedValue(() => {
    return overlayX.value - (OVERLAY_WIDTH * overlayScale.value) / 2;
  });

  const overlayTop = useDerivedValue(() => {
    return overlayY.value - (OVERLAY_HEIGHT * overlayScale.value) / 2;
  });

  const overlayW = useDerivedValue(() => {
    return OVERLAY_WIDTH * overlayScale.value;
  });

  const overlayH = useDerivedValue(() => {
    return OVERLAY_HEIGHT * overlayScale.value;
  });

  // Drag gesture
  const dragGesture = Gesture.Pan()
    .onUpdate((e) => {
      overlayX.value = e.absoluteX;
      overlayY.value = e.absoluteY;
    });

  // Pinch gesture
  const pinchGesture = Gesture.Pinch()
    .onStart(() => {
      savedScale.value = overlayScale.value;
    })
    .onUpdate((e) => {
      const newScale = savedScale.value * e.scale;
      overlayScale.value = Math.max(0.3, Math.min(3, newScale));
    });

  // Combine gestures
  const combinedGesture = Gesture.Simultaneous(dragGesture, pinchGesture);

  // Request permission if not granted
  if (!hasPermission) {
    return (
      <SafeAreaProvider>
        <GestureHandlerRootView style={styles.container}>
          <SafeAreaView style={styles.centered}>
            <Text style={styles.title}>Camera Permission Needed</Text>
            <TouchableOpacity style={styles.button} onPress={requestPermission}>
              <Text style={styles.buttonText}>Grant Permission</Text>
            </TouchableOpacity>
          </SafeAreaView>
        </GestureHandlerRootView>
      </SafeAreaProvider>
    );
  }

  // No camera device found
  if (!device) {
    return (
      <SafeAreaProvider>
        <GestureHandlerRootView style={styles.container}>
          <SafeAreaView style={styles.centered}>
            <Text style={styles.title}>No Camera Found</Text>
          </SafeAreaView>
        </GestureHandlerRootView>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={styles.container}>
        {/* Camera Layer */}
        <Camera
          style={StyleSheet.absoluteFill}
          device={device}
          isActive={true}
          onInitialized={() => setCameraReady(true)}
        />

        {/* Gesture Layer with Skia Canvas */}
        <GestureDetector gesture={combinedGesture}>
          <View style={StyleSheet.absoluteFill}>
            <Canvas style={styles.canvas}>
              {/* FIX: Ensure both video AND currentFrame exist before rendering */}
              {video?.currentFrame && (
                <Image
                  image={video.currentFrame}
                  x={overlayLeft}
                  y={overlayTop}
                  width={overlayW}
                  height={overlayH}
                  fit="contain"
                />
              )}
            </Canvas>
          </View>
        </GestureDetector>

        {/* UI Layer */}
        <SafeAreaView style={styles.uiLayer} pointerEvents="none">
          <Text style={styles.status}>
            Camera: {cameraReady ? '✅ Ready' : '⏳ Loading...'}
          </Text>
          {/* FIX: Simplified check for status display */}
          <Text style={styles.status}>
            Video: {video?.currentFrame ? '✅ Loaded' : '⏳ Loading...'}
          </Text>
          <Text style={styles.status}>
            Drag to move • Pinch to resize
          </Text>
        </SafeAreaView>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  canvas: {
    flex: 1,
  },
  uiLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    padding: 20,
  },
  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  status: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 10,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 5,
    borderRadius: 5,
  },
  button: {
    backgroundColor: '#4A90D9',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});
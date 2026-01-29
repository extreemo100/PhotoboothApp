import {useState, useCallback} from 'react';

import {OverlayConfig, Position} from '../types';

const DEFAULT_POSITION: Position = {x: 50, y: -50};
const DEFAULT_SCALE = 1.0;

export function useOverlay() {
  const [activeOverlay, setActiveOverlay] = useState<OverlayConfig | null>(null);
  const [overlayPosition, setOverlayPosition] = useState<Position>(DEFAULT_POSITION);
  const [overlayScale, setOverlayScale] = useState(DEFAULT_SCALE);

  // Update position
  const updatePosition = useCallback((position: Position) => {
    setOverlayPosition(position);
  }, []);

  // Update scale
  const updateScale = useCallback((scale: number) => {
    setOverlayScale(scale);
  }, []);

  // Reset overlay position and scale
  const resetOverlay = useCallback(() => {
    setOverlayPosition(DEFAULT_POSITION);
    setOverlayScale(DEFAULT_SCALE);
  }, []);

  // Select overlay (also resets position)
  const selectOverlay = useCallback((overlay: OverlayConfig | null) => {
    setActiveOverlay(overlay);
    if (overlay) {
      resetOverlay();
    }
  }, [resetOverlay]);

  return {
    activeOverlay,
    overlayPosition,
    overlayScale,
    setActiveOverlay: selectOverlay,
    updatePosition,
    updateScale,
    resetOverlay,
  };
}

import { useState, useCallback } from 'react';

export function useAnimation() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [currentDance, setCurrentDance] = useState(0);

  const dances = ['bounce', 'spin', 'wave', 'groove'];

  const toggle = useCallback(() => setIsPlaying(p => !p), []);

  const nextDance = useCallback(() => {
    setCurrentDance(d => (d + 1) % dances.length);
  }, [dances.length]);

  const changeSpeed = useCallback((newSpeed) => {
    setSpeed(newSpeed);
  }, []);

  return { isPlaying, speed, currentDance, danceName: dances[currentDance], toggle, nextDance, changeSpeed };
}

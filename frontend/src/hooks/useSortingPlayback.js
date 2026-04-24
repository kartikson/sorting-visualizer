import { useState, useEffect, useRef, useCallback } from 'react';

export function useSortingPlayback() {
  const [steps, setSteps] = useState([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(50); // ms per step
  const [isFinished, setIsFinished] = useState(false);
  
  const timerRef = useRef(null);

  // Load new steps
  const loadSteps = useCallback((newSteps) => {
    setSteps(newSteps);
    setCurrentStepIndex(0);
    setIsPlaying(false);
    setIsFinished(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const play = useCallback(() => {
    if (currentStepIndex < steps.length - 1) {
      setIsPlaying(true);
      setIsFinished(false);
    }
  }, [currentStepIndex, steps.length]);

  const pause = useCallback(() => {
    setIsPlaying(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const stepForward = useCallback(() => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    }
  }, [currentStepIndex, steps.length]);

  const stepBackward = useCallback(() => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  }, [currentStepIndex]);

  const reset = useCallback(() => {
    setCurrentStepIndex(0);
    setIsPlaying(false);
    setIsFinished(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  // Handle Playback Loop
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentStepIndex((prev) => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            setIsFinished(true);
            clearInterval(timerRef.current);
            return prev;
          }
          return prev + 1;
        });
      }, 1000 / speed); // Speed is steps per second, wait ms = 1000/speed. Let's say speed is 1 to 100. If 100, 10ms.
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, speed, steps.length]);

  const currentStep = steps.length > 0 ? steps[currentStepIndex] : null;

  return {
    steps,
    currentStep,
    currentStepIndex,
    isPlaying,
    isFinished,
    speed,
    setSpeed,
    loadSteps,
    play,
    pause,
    stepForward,
    stepBackward,
    reset,
    progress: steps.length > 0 ? (currentStepIndex / (steps.length - 1)) * 100 : 0
  };
}

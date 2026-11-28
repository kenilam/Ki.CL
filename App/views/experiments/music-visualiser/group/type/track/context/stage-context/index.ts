import { useCallback, useRef } from 'react';

/** The picture's canvas, for recording a clip of it. The picture tells it its canvas. */
const useStageContext = () => {
  const stage = useRef<HTMLCanvasElement | null>(null);

  const setStage = useCallback((canvas: HTMLCanvasElement | null) => {
    stage.current = canvas;
  }, []);

  return { setStage, stage };
};

export { useStageContext };

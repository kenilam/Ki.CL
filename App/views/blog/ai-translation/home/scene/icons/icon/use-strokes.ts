import { useEffect, useMemo } from 'react';

// Shapes
import * as strokes from './strokes';

// Constants
import type { Name } from '@/views/blog/ai-translation/home/scene/constants';

const useStrokes = (name: Name) => {
  const geometry = useMemo(() => {
    return strokes.geometry(name);
  }, [name]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  return geometry;
};

export { useStrokes };

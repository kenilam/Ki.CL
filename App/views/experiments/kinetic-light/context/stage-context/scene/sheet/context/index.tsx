import React, {
  PropsWithChildren,
  createContext,
  useContext,
  useEffect,
  useMemo,
} from 'react';

// Three
import { Fiber, THREE } from '@/three';

// Context
import { useSceneContext } from '@/views/experiments/kinetic-light/context/stage-context/scene/context';

// Stage
import { readPalette } from '@/views/experiments/kinetic-light/context/stage-context/palette';

// Geometry
import { toGeometry } from '@/views/experiments/kinetic-light/context/stage-context/scene/sheet/geometry';

type ContextValue = {
  geometry: THREE.BufferGeometry;
  palette: ReturnType<typeof readPalette>;
};

const Context = createContext<ContextValue | null>(null);

const SheetProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const { sheet } = useSceneContext();
  const { gl } = Fiber.useThree();
  const palette = useMemo(() => {
    return readPalette(gl.domElement);
  }, [gl]);
  const geometry = useMemo(() => {
    return toGeometry(sheet.svg);
  }, [sheet]);

  useEffect(() => {
    return () => {
      return geometry?.dispose();
    };
  }, [geometry]);

  if (!geometry) {
    return null;
  }

  return (
    <Context.Provider value={{ geometry, palette }}>
      {children}
    </Context.Provider>
  );
};

const useSheetContext = () => {
  const value = useContext(Context);

  if (!value) {
    throw new Error('useSheetContext needs the SheetProvider around it.');
  }

  return value;
};

export { SheetProvider, useSheetContext };

import { useCallback, useMemo, useRef, useState } from 'react';

// Physics
import type { RapierRigidBody } from '@react-three/rapier';

// Context
import type {
  Box,
  useWorkspaceContext,
} from '@/views/experiments/factory-arm/home/workspace/context';

// Stack
import { stack } from '@/views/experiments/factory-arm/home/workspace/context';

// Spec

type Body = { body: RapierRigidBody; box: Box };

/** The cases the arm moves, built from the applied setup, and their bodies. */
const useCasesContext = ({
  applied,
}: Pick<ReturnType<typeof useWorkspaceContext>, 'applied'>) => {
  const bodies = useRef(new Map<string, Body>());
  const [boxes, setBoxes] = useState(() => {
    return stack(applied.pile, applied.stacks);
  });

  const remove = useCallback((id: string) => {
    setBoxes((current) => {
      return current.filter((box) => {
        return box.id !== id;
      });
    });
  }, []);

  const write = useMemo(() => {
    return {
      /** Registers a case's body, and returns what unregisters it. */
      track: (id: string, entry: Body) => {
        bodies.current.set(id, entry);

        return () => {
          bodies.current.delete(id);
        };
      },
    };
  }, []);

  return useMemo(() => {
    return { bodies, boxes, remove, ...write };
  }, [boxes, remove, write]);
};

export { useCasesContext };

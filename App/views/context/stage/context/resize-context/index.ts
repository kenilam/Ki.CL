// Hooks
import { useResizeObserver } from 'design/hooks';

const useResizeContext = () => {
  const { node, rect } = useResizeObserver<HTMLDivElement>();

  return { columns: rect?.width ?? 0, node };
};

export { useResizeContext };

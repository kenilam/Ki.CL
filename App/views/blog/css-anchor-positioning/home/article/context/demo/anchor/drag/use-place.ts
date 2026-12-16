// Context
import { useDemoContext } from '@/views/blog/css-anchor-positioning/home/article/context/demo';

const clamp = (value: number, max: number) => {
  return Math.min(Math.max(value, 0), max);
};

const usePlace = () => {
  const { setSpot, stage } = useDemoContext();

  return (button: HTMLElement, inline: number, block: number) => {
    const area = stage.current;

    if (!area) {
      return;
    }

    setSpot({
      block: clamp(block, 1 - button.offsetHeight / area.clientHeight),
      inline: clamp(inline, 1 - button.offsetWidth / area.clientWidth),
    });
  };
};

export { usePlace };

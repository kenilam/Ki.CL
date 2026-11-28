import { useQuotesContext } from '@/views/resume/home/page/article/sections/section/body/mentoring/quotes/context';
import type { Quote } from '@/views/resume/home/page/article/sections/section/body/mentoring/quotes/quote/use-quote';

const useOpen = ({ writtenAt }: Pick<Quote, 'writtenAt'>) => {
  const { opened, setOpened } = useQuotesContext();
  const open = opened === writtenAt;

  return {
    open,
    toggle: () => {
      setOpened(open ? null : writtenAt);
    },
  };
};

export { useOpen };

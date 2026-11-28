import { useState } from 'react';

const useOpenedContext = () => {
  const [opened, setOpened] = useState<string | null>(null);

  return { opened, setOpened };
};

export { useOpenedContext };

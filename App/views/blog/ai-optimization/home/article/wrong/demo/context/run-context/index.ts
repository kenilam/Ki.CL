import { useState } from 'react';

const useRunContext = () => {
  const [run, setRun] = useState(0);

  const again = () => {
    setRun((count) => {
      return count + 1;
    });
  };

  return { again, run };
};

export { useRunContext };

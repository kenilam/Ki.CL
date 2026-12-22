import { useEffect, useState } from 'react';

import * as server from './server';

type Answers = Awaited<ReturnType<typeof server.read>>;

const useAnswersContext = () => {
  const [answers, setAnswers] = useState<Answers | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const ask = async () => {
      try {
        setAnswers(await server.read());
      } catch {
        setFailed(true);
      }
    };

    void ask();
  }, []);

  return { answers, failed };
};

export { useAnswersContext };

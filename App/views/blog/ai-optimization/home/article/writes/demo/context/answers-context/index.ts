import { useState } from 'react';

import * as server from './server';

type Answers = Awaited<ReturnType<typeof server.read>>;

const useAnswersContext = () => {
  const [answers, setAnswers] = useState<Answers | null>(null);
  const [asking, setAsking] = useState(false);
  const [failed, setFailed] = useState(false);

  const ask = async () => {
    setAsking(true);
    setFailed(false);

    try {
      setAnswers(await server.read());
    } catch {
      setFailed(true);
    } finally {
      setAsking(false);
    }
  };

  return { answers, ask, asking, failed };
};

export { useAnswersContext };

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { usePlayerContext } from '@/views/experiments/kinetic-light/song/player/context';

const useLine = (): string => {
  const { arranging, error, piece, playbackState, voice } = usePlayerContext();
  const translations = {
    common: useTranslation(),
    kineticLight: useTranslation('kinetic-light'),
  };

  let line = translations.kineticLight.t('source', { context: piece.source });

  if (voice === 'wurlitzer') {
    line = translations.kineticLight.t('credit', { context: 'wurlitzer' });
  }

  if (playbackState === 'loading') {
    line = translations.kineticLight.t('status', { context: 'loading' });
  }

  if (arranging) {
    line = translations.common.t('arranging');
  }

  if (error) {
    line = error.message;
  }

  if (playbackState === 'failed') {
    line = translations.kineticLight.t('error', { context: 'playback' });
  }

  return line;
};

export { useLine };

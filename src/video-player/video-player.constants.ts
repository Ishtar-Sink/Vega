import type { VideoPlayerLabels } from './video-player.types';

export const DEFAULT_VIDEO_PLAYER_LOCALE = 'pt-BR';

export const DEFAULT_VIDEO_PLAYER_LABELS: VideoPlayerLabels = {
  play: 'Tocar',
  pause: 'Pausar',
  previousFrame: 'Quadro anterior',
  nextFrame: 'Próximo quadro',
  progress: 'Progresso',
  speed: 'Velocidade',
  fullscreen: 'Tela cheia',
  exitFullscreen: 'Sair da tela cheia',
  of: 'de',
};

export const SPEEDS = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2] as const;
export const FRAME_SECONDS = 1 / 30;

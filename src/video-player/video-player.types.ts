import type { ComponentPropsWithRef } from 'react';

/** Textos dos controles, sobrescrevíveis por quem usa. */
export interface VideoPlayerLabels {
  /** Botão que toca. */
  play: string;
  /** Botão que pausa. */
  pause: string;
  /** Botão que volta um quadro. */
  previousFrame: string;
  /** Botão que avança um quadro. */
  nextFrame: string;
  /** Barra de progresso. */
  progress: string;
  /** Botão da velocidade, seguido do valor atual. */
  speed: string;
  /** Botão que entra na tela cheia. */
  fullscreen: string;
  /** O mesmo botão, já na tela cheia. */
  exitFullscreen: string;
  /** Palavra entre o tempo atual e a duração, lida na barra de progresso. */
  of: string;
}

export interface VideoPlayerProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'aria-label' | 'children' | 'role' | 'tabIndex'
> {
  /** Endereço do vídeo. */
  src: string;
  /** Nome acessível do player. */
  label: string;
  /** Textos que trocam os padrões em pt-br. */
  labels?: Partial<VideoPlayerLabels>;
  /** Locale do número da velocidade. Padrão: `pt-BR`. */
  locale?: string;
}

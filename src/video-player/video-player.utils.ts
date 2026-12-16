import { SPEEDS } from './video-player.constants';

/** Formata segundos como `m:ss`, ou `h:mm:ss` a partir de uma hora. */
export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const hours = Math.floor(total / 3600);
  const minutes = String(Math.floor((total % 3600) / 60));
  const rest = String(total % 60).padStart(2, '0');
  return hours > 0 ? `${String(hours)}:${minutes.padStart(2, '0')}:${rest}` : `${minutes}:${rest}`;
}

export function formatSpeed(speed: number, locale: string): string {
  return `${new Intl.NumberFormat(locale).format(speed)}×`;
}

/** Velocidade seguinte; depois da maior, volta à menor. */
export function nextSpeed(speed: number): number {
  return SPEEDS.find((option) => option > speed) ?? SPEEDS[0];
}

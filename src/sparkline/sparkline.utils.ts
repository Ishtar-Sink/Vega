import { VIEWBOX_HEIGHT, VIEWBOX_PADDING, VIEWBOX_WIDTH } from './sparkline.constants';

export type TrendDirection = 'increase' | 'decrease' | 'noChange';

/** Direção de uma variação: positiva é alta, negativa é queda, zero é estável. */
export function directionOf(change: number): TrendDirection {
  if (change > 0) return 'increase';
  if (change < 0) return 'decrease';
  return 'noChange';
}

/** Pontos da linha no `viewBox`: valores espalhados na largura e na altura, com margem. */
export function sparkPoints(data: readonly number[]): { x: number; y: number }[] {
  const count = data.length;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const drawable = VIEWBOX_HEIGHT - 2 * VIEWBOX_PADDING;
  return data.map((value, index) => ({
    x: count === 1 ? VIEWBOX_WIDTH / 2 : (index * VIEWBOX_WIDTH) / (count - 1),
    y:
      max === min
        ? VIEWBOX_HEIGHT / 2
        : VIEWBOX_HEIGHT - VIEWBOX_PADDING - ((value - min) / (max - min)) * drawable,
  }));
}

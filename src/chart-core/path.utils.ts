import type { ChartPoint } from './chart-core.types';

// Duas casas; `-0` vira `0`.
function num(n: number): string {
  return String(Math.round(n * 100) / 100 + 0);
}

function pair(point: ChartPoint): string {
  return num(point.x) + ',' + num(point.y);
}

/** Caminho da linha; um ponto `null` levanta a caneta (CB-09). */
export function linePath(points: readonly (ChartPoint | null)[]): string {
  let path = '';
  let penDown = false;
  for (const point of points) {
    if (!point) {
      penDown = false;
      continue;
    }
    path += (penDown ? 'L' : 'M') + pair(point);
    penDown = true;
  }
  return path;
}

function segments(
  top: readonly (ChartPoint | null)[],
  base: readonly (ChartPoint | null)[],
): [ChartPoint, ChartPoint][][] {
  const result: [ChartPoint, ChartPoint][][] = [];
  let current: [ChartPoint, ChartPoint][] = [];
  top.forEach((point, i) => {
    const under = base[i];
    if (point && under) {
      current.push([point, under]);
      return;
    }
    if (current.length > 0) result.push(current);
    current = [];
  });
  if (current.length > 0) result.push(current);
  return result;
}

/** Caminho da área entre o topo e a base, dividido onde falta um ponto. */
export function areaPath(
  top: readonly (ChartPoint | null)[],
  base: readonly (ChartPoint | null)[],
): string {
  return segments(top, base)
    .map((segment) => {
      const upper = segment.map(([point]) => pair(point));
      const lower = segment.map(([, under]) => pair(under)).reverse();
      return 'M' + upper.join('L') + 'L' + lower.join('L') + 'Z';
    })
    .join('');
}

function polar(cx: number, cy: number, r: number, a: number): string {
  return pair({ x: cx + r * Math.sin(a), y: cy - r * Math.cos(a) });
}

function slice(
  cx: number,
  cy: number,
  inner: number,
  outer: number,
  start: number,
  end: number,
): string {
  const large = end - start > Math.PI ? '1' : '0';
  return (
    'M' +
    polar(cx, cy, outer, start) +
    'A' +
    num(outer) +
    ',' +
    num(outer) +
    ',0,' +
    large +
    ',1,' +
    polar(cx, cy, outer, end) +
    'L' +
    polar(cx, cy, inner, end) +
    'A' +
    num(inner) +
    ',' +
    num(inner) +
    ',0,' +
    large +
    ',0,' +
    polar(cx, cy, inner, start) +
    'Z'
  );
}

// Círculo fechado em duas metades; o sentido oposto do interno abre o furo do anel.
function circle(cx: number, cy: number, r: number, start: number, sweep: string): string {
  const arc = 'A' + num(r) + ',' + num(r) + ',0,0,' + sweep + ',';
  const from = polar(cx, cy, r, start);
  const half = sweep === '1' ? start + Math.PI : start - Math.PI;
  return 'M' + from + arc + polar(cx, cy, r, half) + arc + from + 'Z';
}

/**
 * Fatia da rosca, com ângulos em radianos, `0` às 12 horas e sentido horário.
 * O anel completo sai em duas metades: o arco SVG com início igual ao fim não desenha nada.
 */
export function arcPath(
  cx: number,
  cy: number,
  inner: number,
  outer: number,
  start: number,
  end: number,
): string {
  if (end - start >= 2 * Math.PI - 1e-9) {
    return circle(cx, cy, outer, start, '1') + circle(cx, cy, inner, start, '0');
  }
  return slice(cx, cy, inner, outer, start, end);
}

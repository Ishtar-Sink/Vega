import { MIN_LABEL_SPACING } from './heatmap.constants';

/** Matriz `rows × columns`: soma os valores da mesma célula, 0 sem dado, ignora linha ou coluna desconhecida. */
export function heatmapGrid<D>(
  data: readonly D[],
  rows: readonly string[],
  columns: readonly string[],
  row: (d: D) => string,
  column: (d: D) => string,
  value: (d: D) => number,
): number[][] {
  const grid = rows.map(() => columns.map(() => 0));
  for (const d of data) {
    const cells = grid[rows.indexOf(row(d))];
    const j = columns.indexOf(column(d));
    if (cells && j >= 0) cells[j] = (cells[j] ?? 0) + value(d);
  }
  return grid;
}

/** Maior valor da grade, no mínimo 0. */
export function gridMax(grid: readonly (readonly number[])[]): number {
  return Math.max(0, ...grid.flat());
}

/** Intensidade de 0 a 100; negativo e máximo zero valem 0. */
export function intensity(v: number, max: number): number {
  return max <= 0 ? 0 : Math.round((100 * Math.max(0, v)) / max);
}

/** De quantas em quantas colunas mostrar o rótulo para não encostarem. */
export function labelStep(
  count: number,
  available: number,
  minSpacing: number = MIN_LABEL_SPACING,
): number {
  return Math.max(1, Math.ceil((count * minSpacing) / available));
}

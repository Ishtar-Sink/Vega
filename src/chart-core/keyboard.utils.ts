import type { ChartPosition } from './chart-core.types';

function clamp(n: number, size: number): number {
  return Math.min(Math.max(0, n), Math.max(0, size - 1));
}

/** Limita a posição ao tamanho da grade. */
export function clampPosition(
  position: ChartPosition,
  rows: number,
  columns: number,
): ChartPosition {
  return { row: clamp(position.row, rows), column: clamp(position.column, columns) };
}

/** Próxima posição pela tecla, sem dar a volta nas bordas; `null` numa tecla sem efeito. */
export function nextPosition(
  position: ChartPosition,
  key: string,
  rows: number,
  columns: number,
): ChartPosition | null {
  const { row, column } = position;
  let next: ChartPosition;
  switch (key) {
    case 'ArrowRight':
      next = { row, column: column + 1 };
      break;
    case 'ArrowLeft':
      next = { row, column: column - 1 };
      break;
    case 'ArrowDown':
      next = { row: row + 1, column };
      break;
    case 'ArrowUp':
      next = { row: row - 1, column };
      break;
    case 'Home':
      next = { row, column: 0 };
      break;
    case 'End':
      next = { row, column: columns - 1 };
      break;
    default:
      return null;
  }
  return clampPosition(next, rows, columns);
}

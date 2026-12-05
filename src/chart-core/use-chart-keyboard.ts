import { type KeyboardEvent, useState } from 'react';
import type { ChartKeyboard, ChartKeyboardOptions, ChartPosition } from './chart-core.types';
import { clampPosition, nextPosition } from './keyboard.utils';

/**
 * Tabindex itinerante: só a marca ativa entra no Tab, e as setas, Home e End movem o foco.
 * Gráficos de uma dimensão (rosca, dispersão) usam `rows: 1`; a marca leva `data-row` e
 * `data-column`.
 */
export function useChartKeyboard({ rows, columns }: ChartKeyboardOptions): ChartKeyboard {
  const [position, setPosition] = useState<ChartPosition>({ row: 0, column: 0 });
  // A grade encolhe quando uma série é escondida.
  const active = clampPosition(position, rows, columns);
  const isActive = (row: number, column: number) => row === active.row && column === active.column;
  const tabIndexOf = (row: number, column: number): 0 | -1 => (isActive(row, column) ? 0 : -1);
  const onKeyDown = (event: KeyboardEvent) => {
    const next = nextPosition(active, event.key, rows, columns);
    if (!next) return;
    event.preventDefault();
    setPosition(next);
    event.currentTarget
      .closest('svg')
      ?.querySelector<SVGElement>(
        '[data-row="' + String(next.row) + '"][data-column="' + String(next.column) + '"]',
      )
      ?.focus();
  };
  return { active, setActive: setPosition, onKeyDown, tabIndexOf, isActive };
}

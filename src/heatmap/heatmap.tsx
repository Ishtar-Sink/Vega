import { type CSSProperties, useId, useState } from 'react';
import { ChartAxis } from '../chart-core/chart-axis';
import { CHART_MARGIN } from '../chart-core/chart-core.constants';
import core from '../chart-core/chart-core.module.css';
import { defaultFormatValue, markLabel } from '../chart-core/format.utils';
import { useChartKeyboard } from '../chart-core/use-chart-keyboard';
import { useChartWidth } from '../chart-core/use-chart-width';
import { ChartTooltip } from '../chart-tooltip/chart-tooltip';
import { CELL_GAP, CELL_HEIGHT } from './heatmap.constants';
import styles from './heatmap.module.css';
import type { HeatmapProps } from './heatmap.types';
import { gridMax, heatmapGrid, intensity, labelStep } from './heatmap.utils';

interface Cell {
  row: number;
  column: number;
}

/** Mapa de calor de linhas por colunas, com a escala de `--chart-1` e dica no foco e no mouse. */
export function Heatmap<D>({
  data,
  rows,
  columns,
  row,
  column,
  value,
  formatValue,
  'aria-label': ariaLabel,
  // O contrato aceita `labels`, mas o mapa de calor ainda não tem texto próprio.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  labels: _labels,
  className,
  ref,
  ...rest
}: HeatmapProps<D>) {
  const format = formatValue ?? defaultFormatValue();
  const { ref: widthRef, width } = useChartWidth<HTMLDivElement>();
  const grid = heatmapGrid(data, rows, columns, row, column, value);
  const max = gridMax(grid);
  const innerWidth = width - CHART_MARGIN.left - CHART_MARGIN.right;
  const cellWidth = innerWidth / columns.length;
  const height = rows.length * CELL_HEIGHT + CHART_MARGIN.top + CHART_MARGIN.bottom;
  const step = labelStep(columns.length, innerWidth);
  const keyboard = useChartKeyboard({ rows: rows.length, columns: columns.length });
  const [open, setOpen] = useState<Cell | null>(null);
  const tooltipId = useId();
  const close = () => {
    setOpen(null);
  };
  const openValue = open ? (grid[open.row]?.[open.column] ?? 0) : 0;

  return (
    <div {...rest} ref={ref} className={[styles.root, className].filter(Boolean).join(' ')}>
      <div ref={widthRef} className={styles.plot}>
        {width > 0 ? (
          <svg
            width={width}
            height={height}
            role="group"
            aria-label={ariaLabel}
            aria-describedby={open ? tooltipId : undefined}
          >
            <g transform={`translate(${String(CHART_MARGIN.left)} ${String(CHART_MARGIN.top)})`}>
              <ChartAxis
                orientation="left"
                ticks={rows.map((r, i) => ({ value: r, position: (i + 0.5) * CELL_HEIGHT }))}
                length={0}
              />
              <ChartAxis
                orientation="bottom"
                ticks={columns
                  .map((c, j) => ({ value: c, position: (j + 0.5) * cellWidth, j }))
                  .filter(({ j }) => j % step === 0)}
                length={rows.length * CELL_HEIGHT}
              />
            </g>
            {rows.map((r, i) =>
              columns.map((c, j) => {
                const v = grid[i]?.[j] ?? 0;
                const level = intensity(v, max);
                return (
                  <rect
                    key={r + '|' + c}
                    role="img"
                    aria-label={markLabel(r, c, format(v))}
                    tabIndex={keyboard.tabIndexOf(i, j)}
                    data-row={i}
                    data-column={j}
                    data-intensity={level}
                    x={CHART_MARGIN.left + j * cellWidth}
                    y={CHART_MARGIN.top + i * CELL_HEIGHT}
                    width={cellWidth}
                    height={CELL_HEIGHT}
                    strokeWidth={CELL_GAP}
                    className={[core.mark, styles.cell].join(' ')}
                    style={{ '--intensity': String(level) + '%' } as CSSProperties}
                    onKeyDown={keyboard.onKeyDown}
                    onFocus={() => {
                      keyboard.setActive({ row: i, column: j });
                      setOpen({ row: i, column: j });
                    }}
                    onMouseEnter={() => {
                      setOpen({ row: i, column: j });
                    }}
                    onBlur={close}
                    onMouseLeave={close}
                  />
                );
              }),
            )}
          </svg>
        ) : null}
      </div>
      {open ? (
        <ChartTooltip
          id={tooltipId}
          title={(rows[open.row] ?? '') + ', ' + (columns[open.column] ?? '')}
          items={[
            {
              key: 'value',
              name: ariaLabel,
              color:
                'color-mix(in oklab, var(--chart-1) ' +
                String(intensity(openValue, max)) +
                '%, var(--surface-muted))',
              value: format(openValue),
            },
          ]}
          x={CHART_MARGIN.left + (open.column + 0.5) * cellWidth}
          y={CHART_MARGIN.top + open.row * CELL_HEIGHT}
        />
      ) : null}
    </div>
  );
}

export type { HeatmapProps } from './heatmap.types';

import { useId } from 'react';
import { ChartAxis } from '../chart-core/chart-axis';
import { CHART_HEIGHT, CHART_MARGIN } from '../chart-core/chart-core.constants';
import core from '../chart-core/chart-core.module.css';
import { markLabel } from '../chart-core/format.utils';
import { ChartTooltip } from '../chart-tooltip/chart-tooltip';
import { DEFAULT_BAR_LAYOUT, DEFAULT_BAR_ORIENTATION } from './bar-chart.constants';
import styles from './bar-chart.module.css';
import type { BarChartProps } from './bar-chart.types';
import { useBarChart } from './use-bar-chart';

/** Gráfico de barras verticais ou horizontais, simples, empilhadas ou agrupadas. */
export function BarChart<D, K extends string>({
  data,
  series,
  x,
  value,
  orientation = DEFAULT_BAR_ORIENTATION,
  layout = DEFAULT_BAR_LAYOUT,
  timeBucket,
  hiddenKeys,
  formatValue,
  labels,
  'aria-label': ariaLabel,
  className,
  ref,
  ...rest
}: BarChartProps<D, K>) {
  const tooltipId = useId();
  const { widthRef, width, marks, axes, keyboard, format, tip, tipTitle, tipItems, open, close } =
    useBarChart({
      data,
      series,
      x,
      value,
      orientation,
      layout,
      timeBucket,
      hiddenKeys,
      formatValue,
      labels,
    });

  return (
    <div {...rest} ref={ref} className={[styles.root, className].filter(Boolean).join(' ')}>
      <div ref={widthRef} className={styles.plot}>
        {width > 0 ? (
          <svg
            width={width}
            height={CHART_HEIGHT}
            role="group"
            aria-label={ariaLabel}
            aria-describedby={tip ? tooltipId : undefined}
          >
            <g transform={`translate(${String(CHART_MARGIN.left)} ${String(CHART_MARGIN.top)})`}>
              <ChartAxis orientation="bottom" ticks={axes.bottom} length={axes.plotHeight} />
              <ChartAxis orientation="left" ticks={axes.left} length={axes.plotWidth} />
            </g>
            {marks.map((mark) => (
              <rect
                key={`${String(mark.row)}-${String(mark.column)}`}
                role="img"
                aria-label={markLabel(mark.series.name, mark.category.label, format(mark.value))}
                tabIndex={keyboard.tabIndexOf(mark.row, mark.dataColumn)}
                data-row={mark.row}
                data-column={mark.dataColumn}
                data-series={mark.series.key}
                data-category={mark.category.label}
                x={mark.x}
                y={mark.y}
                width={mark.width}
                height={mark.height}
                className={[core.mark, tip && tip.column !== mark.dataColumn ? core.dimmed : '']
                  .filter(Boolean)
                  .join(' ')}
                style={{ fill: mark.series.color }}
                onFocus={() => {
                  keyboard.setActive({ row: mark.row, column: mark.dataColumn });
                  open(mark);
                }}
                onBlur={close}
                onMouseEnter={() => {
                  open(mark);
                }}
                onMouseLeave={close}
                onKeyDown={keyboard.onKeyDown}
              />
            ))}
          </svg>
        ) : null}
      </div>
      {tip ? (
        <ChartTooltip id={tooltipId} title={tipTitle} items={tipItems} x={tip.x} y={tip.y} />
      ) : null}
    </div>
  );
}

export type { BarChartProps } from './bar-chart.types';
export type { ChartLabels, ChartSeries } from '../chart-core/chart-core.types';

import { useId } from 'react';
import { ChartAxis } from '../chart-core/chart-axis';
import { CHART_HEIGHT, CHART_MARGIN } from '../chart-core/chart-core.constants';
import core from '../chart-core/chart-core.module.css';
import { markLabel } from '../chart-core/format.utils';
import { ChartTooltip } from '../chart-tooltip/chart-tooltip';
import { DEFAULT_LINE_VARIANT, POINT_RADIUS } from './line-chart.constants';
import styles from './line-chart.module.css';
import type { LineChartProps } from './line-chart.types';
import { useLineChart } from './use-line-chart';

/** Gráfico de linha, área ou área empilhada, com linha-guia e dica no x mais próximo. */
export function LineChart<D, K extends string>({
  data,
  series,
  x,
  value,
  variant = DEFAULT_LINE_VARIANT,
  timeBucket,
  hiddenKeys,
  formatValue,
  labels,
  'aria-label': ariaLabel,
  className,
  ref,
  ...rest
}: LineChartProps<D, K>) {
  const tooltipId = useId();
  const {
    widthRef,
    width,
    series: visible,
    columns,
    dataColumns,
    geometry,
    keyboard,
    format,
    active,
    tip,
    axes,
    onMouseMove,
    onMouseLeave,
    focusPoint,
    blur,
  } = useLineChart({
    data,
    series,
    x,
    value,
    variant,
    timeBucket,
    hiddenKeys,
    formatValue,
    labels,
  });
  const top = CHART_MARGIN.top;
  const bottom = CHART_HEIGHT - CHART_MARGIN.bottom;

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
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
          >
            <g transform={`translate(${String(CHART_MARGIN.left)} ${String(CHART_MARGIN.top)})`}>
              <ChartAxis orientation="bottom" ticks={axes.bottom} length={axes.plotHeight} />
              <ChartAxis orientation="left" ticks={axes.left} length={axes.plotWidth} />
            </g>
            {visible.map((s, row) => {
              const shape = geometry.series[row];
              if (!shape) return null;
              return (
                <g key={s.key}>
                  {shape.area ? (
                    <path
                      aria-hidden="true"
                      className={styles.area}
                      data-area={s.key}
                      d={shape.area}
                      style={{ fill: s.color }}
                    />
                  ) : null}
                  <path
                    aria-hidden="true"
                    className={styles.line}
                    data-line={s.key}
                    d={shape.line}
                    style={{ stroke: s.color }}
                  />
                </g>
              );
            })}
            {active !== null ? (
              <line
                aria-hidden="true"
                data-guide
                className={styles.guide}
                x1={0}
                x2={0}
                y1={top}
                y2={bottom}
                style={{ transform: 'translateX(' + String(geometry.columnX[active]) + 'px)' }}
              />
            ) : null}
            {visible.flatMap((s, row) =>
              dataColumns.map((column, dc) => {
                const point = geometry.series[row]?.points[column];
                const label = columns[column]?.label;
                if (!point || label === undefined) return null;
                return (
                  <circle
                    key={`${s.key}-${String(column)}`}
                    role="img"
                    aria-label={markLabel(s.name, label, format(point.value))}
                    tabIndex={keyboard.tabIndexOf(row, dc)}
                    data-row={row}
                    data-column={dc}
                    data-series={s.key}
                    cx={point.x}
                    cy={point.y}
                    r={POINT_RADIUS}
                    className={[
                      core.mark,
                      styles.point,
                      active === column ? styles.pointActive : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    style={{ fill: s.color }}
                    onFocus={() => {
                      focusPoint(row, dc);
                    }}
                    onBlur={blur}
                    onKeyDown={keyboard.onKeyDown}
                  />
                );
              }),
            )}
          </svg>
        ) : null}
      </div>
      {tip ? (
        <ChartTooltip id={tooltipId} title={tip.title} items={tip.items} x={tip.x} y={tip.y} />
      ) : null}
    </div>
  );
}

export type { LineChartProps } from './line-chart.types';
export type { ChartLabels, ChartSeries } from '../chart-core/chart-core.types';

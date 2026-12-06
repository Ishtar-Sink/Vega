import { useId, useState } from 'react';
import { ChartAxis } from '../chart-core/chart-axis';
import {
  CHART_HEIGHT,
  CHART_MARGIN,
  DEFAULT_CHART_LABELS,
} from '../chart-core/chart-core.constants';
import core from '../chart-core/chart-core.module.css';
import { useChartFrameWarning } from '../chart-core/chart-frame-context';
import { defaultFormatValue, markLabel } from '../chart-core/format.utils';
import { linearScale, niceDomain } from '../chart-core/scale.utils';
import { resolveSeries } from '../chart-core/series.utils';
import { useChartKeyboard } from '../chart-core/use-chart-keyboard';
import { useChartWidth } from '../chart-core/use-chart-width';
import { ChartTooltip } from '../chart-tooltip/chart-tooltip';
import { POINT_RADIUS } from './scatter-chart.constants';
import styles from './scatter-chart.module.css';
import type { ScatterChartProps } from './scatter-chart.types';
import { extent, scatterPoints } from './scatter-chart.utils';

/** Dispersão de uma ou mais séries em dois eixos numéricos, com dica no foco e no mouse. */
export function ScatterChart<D, K extends string>({
  data,
  series,
  x,
  y,
  seriesOf,
  hiddenKeys = [],
  formatValue,
  labels,
  'aria-label': ariaLabel,
  className,
  ref,
  ...rest
}: ScatterChartProps<D, K>) {
  const texts = { ...DEFAULT_CHART_LABELS, ...labels };
  const format = formatValue ?? defaultFormatValue();
  useChartFrameWarning('ScatterChart', series.length);
  const { ref: widthRef, width } = useChartWidth<HTMLDivElement>();
  const points = scatterPoints(
    data,
    x,
    y,
    seriesOf,
    resolveSeries(series, [], texts.others),
    hiddenKeys,
  );
  // Os domínios usam todos os pontos, para os eixos não pularem ao esconder uma série.
  const cx = linearScale(niceDomain(...extent(data.map(x))), [
    CHART_MARGIN.left,
    width - CHART_MARGIN.right,
  ]);
  const cy = linearScale(niceDomain(...extent(data.map(y))), [
    CHART_HEIGHT - CHART_MARGIN.bottom,
    CHART_MARGIN.top,
  ]);
  const keyboard = useChartKeyboard({ rows: 1, columns: points.length });
  const [open, setOpen] = useState<number | null>(null);
  const tooltipId = useId();
  const tip = open === null ? undefined : points[open];
  const close = () => {
    setOpen(null);
  };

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
              <ChartAxis
                orientation="bottom"
                ticks={cx
                  .ticks()
                  .map((t) => ({ value: format(t), position: cx.map(t) - CHART_MARGIN.left }))}
                length={CHART_HEIGHT - CHART_MARGIN.top - CHART_MARGIN.bottom}
              />
              <ChartAxis
                orientation="left"
                ticks={cy
                  .ticks()
                  .map((t) => ({ value: format(t), position: cy.map(t) - CHART_MARGIN.top }))}
                length={width - CHART_MARGIN.left - CHART_MARGIN.right}
              />
            </g>
            {points.map((p, i) => (
              <circle
                key={p.index}
                role="img"
                aria-label={markLabel(p.series.name, format(p.x), format(p.y))}
                tabIndex={keyboard.tabIndexOf(0, i)}
                data-row={0}
                data-column={i}
                data-series={p.series.key}
                cx={cx.map(p.x)}
                cy={cy.map(p.y)}
                r={POINT_RADIUS}
                className={[core.mark, styles.point, open !== null && open !== i ? core.dimmed : '']
                  .filter(Boolean)
                  .join(' ')}
                style={{ fill: p.series.color }}
                onKeyDown={keyboard.onKeyDown}
                onFocus={() => {
                  keyboard.setActive({ row: 0, column: i });
                  setOpen(i);
                }}
                onMouseEnter={() => {
                  setOpen(i);
                }}
                onBlur={close}
                onMouseLeave={close}
              />
            ))}
          </svg>
        ) : null}
      </div>
      {tip ? (
        <ChartTooltip
          id={tooltipId}
          title={format(tip.x)}
          items={[
            {
              key: tip.series.key,
              name: tip.series.name,
              color: tip.series.color,
              value: format(tip.y),
            },
          ]}
          x={cx.map(tip.x)}
          y={cy.map(tip.y) - POINT_RADIUS}
        />
      ) : null}
    </div>
  );
}

export type { ScatterChartProps } from './scatter-chart.types';

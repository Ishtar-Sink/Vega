import { useId, useState } from 'react';
import { CHART_HEIGHT, DEFAULT_CHART_LABELS } from '../chart-core/chart-core.constants';
import core from '../chart-core/chart-core.module.css';
import { useChartFrameWarning } from '../chart-core/chart-frame-context';
import { defaultFormatValue, markLabel } from '../chart-core/format.utils';
import { arcPath } from '../chart-core/path.utils';
import { useChartKeyboard } from '../chart-core/use-chart-keyboard';
import { useChartWidth } from '../chart-core/use-chart-width';
import { ChartTooltip } from '../chart-tooltip/chart-tooltip';
import { INNER_RATIO, SLICE_GAP } from './donut-chart.constants';
import styles from './donut-chart.module.css';
import type { DonutChartProps } from './donut-chart.types';
import {
  aggregateByCategory,
  buildSlices,
  sliceAnchor,
  sliceAngles,
  visibleTotal,
} from './donut-chart.utils';

/** Rosca com até seis fatias e "Outros", com o total no centro. */
export function DonutChart<D, K extends string>({
  data,
  categories,
  category,
  value,
  hiddenKeys = [],
  formatValue,
  labels,
  'aria-label': ariaLabel,
  className,
  ref,
  ...rest
}: DonutChartProps<D, K>) {
  const texts = { ...DEFAULT_CHART_LABELS, ...labels };
  const format = formatValue ?? defaultFormatValue();
  useChartFrameWarning('DonutChart', categories.length);
  const { ref: widthRef, width } = useChartWidth<HTMLDivElement>();
  const tooltipId = useId();
  const [open, setOpen] = useState<number | null>(null);

  const slices = buildSlices(
    categories,
    aggregateByCategory(data, category, value),
    hiddenKeys,
    texts.others,
  ).filter((slice) => slice.value > 0);
  const angles = sliceAngles(slices.map((slice) => slice.value));
  const keyboard = useChartKeyboard({ rows: 1, columns: slices.length });

  const cx = width / 2;
  const cy = CHART_HEIGHT / 2;
  const outer = Math.min(width, CHART_HEIGHT) / 2 - SLICE_GAP;
  const inner = outer * INNER_RATIO;
  const shown = open === null ? undefined : slices[open];
  const shownAngle = open === null ? undefined : angles[open];
  const anchor = shownAngle
    ? sliceAnchor(cx, cy, (outer + inner) / 2, shownAngle.start, shownAngle.end)
    : undefined;

  return (
    <div {...rest} ref={ref} className={[styles.root, className].filter(Boolean).join(' ')}>
      <div ref={widthRef} className={styles.plot}>
        {width > 0 ? (
          <svg
            role="group"
            aria-label={ariaLabel}
            aria-describedby={shown ? tooltipId : undefined}
            width={width}
            height={CHART_HEIGHT}
          >
            {slices.map((slice, i) => {
              const angle = angles[i];
              if (!angle) return null;
              return (
                <path
                  key={slice.key}
                  // O arco parte das 12 horas em 0; os ângulos da rosca partem de -π/2.
                  d={arcPath(
                    cx,
                    cy,
                    inner,
                    outer,
                    angle.start + Math.PI / 2,
                    angle.end + Math.PI / 2,
                  )}
                  role="img"
                  aria-label={markLabel(ariaLabel, slice.name, format(slice.value))}
                  tabIndex={keyboard.tabIndexOf(0, i)}
                  data-row={0}
                  data-column={i}
                  data-series={slice.key}
                  strokeWidth={SLICE_GAP}
                  className={[
                    core.mark,
                    styles.slice,
                    open !== null && open !== i ? core.dimmed : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  style={{ fill: slice.color }}
                  onKeyDown={keyboard.onKeyDown}
                  onFocus={() => {
                    keyboard.setActive({ row: 0, column: i });
                    setOpen(i);
                  }}
                  onBlur={() => {
                    setOpen(null);
                  }}
                  onMouseEnter={() => {
                    setOpen(i);
                  }}
                  onMouseLeave={() => {
                    setOpen(null);
                  }}
                />
              );
            })}
            <text
              x={cx}
              y={cy}
              className={styles.total}
              textAnchor="middle"
              dominantBaseline="central"
            >
              {format(visibleTotal(slices))}
            </text>
          </svg>
        ) : null}
      </div>
      {shown && anchor ? (
        <ChartTooltip
          id={tooltipId}
          title={shown.name}
          items={[
            { key: shown.key, name: shown.name, color: shown.color, value: format(shown.value) },
          ]}
          x={anchor.x}
          y={anchor.y}
        />
      ) : null}
    </div>
  );
}

export type { DonutChartProps } from './donut-chart.types';

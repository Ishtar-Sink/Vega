import { type MouseEvent, useState } from 'react';
import {
  CHART_HEIGHT,
  CHART_MARGIN,
  DEFAULT_CHART_LABELS,
} from '../chart-core/chart-core.constants';
import type { ChartTick } from '../chart-core/chart-core.types';
import { useChartFrameWarning } from '../chart-core/chart-frame-context';
import { defaultFormatValue } from '../chart-core/format.utils';
import { resolveSeries } from '../chart-core/series.utils';
import { useChartKeyboard } from '../chart-core/use-chart-keyboard';
import { useChartWidth } from '../chart-core/use-chart-width';
import type { ChartTooltipItem } from '../chart-tooltip/chart-tooltip.types';
import { DEFAULT_LINE_VARIANT } from './line-chart.constants';
import type { LineChartProps } from './line-chart.types';
import { lineColumns, lineGeometry, lineMatrix, nearestColumn } from './line-chart.utils';

const shift = (ticks: readonly ChartTick[], offset: number): ChartTick[] =>
  ticks.map((t) => ({ value: t.value, position: t.position - offset }));

export function useLineChart<D, K extends string>(props: Omit<LineChartProps<D, K>, 'aria-label'>) {
  const { data, series, x, value, timeBucket, hiddenKeys, formatValue, labels } = props;
  const texts = { ...DEFAULT_CHART_LABELS, ...labels };
  const format = formatValue ?? defaultFormatValue();
  const { ref: widthRef, width } = useChartWidth<HTMLDivElement>();
  const palette = resolveSeries(series, hiddenKeys ?? [], texts.others);
  const { columns, indexOf, isTime } = lineColumns(data, x, timeBucket);
  const matrix = lineMatrix(data, columns, indexOf, palette.visible, value, palette.overflow);
  const geometry = lineGeometry({
    matrix,
    columns,
    isTime,
    variant: props.variant ?? DEFAULT_LINE_VARIANT,
    width,
    height: CHART_HEIGHT,
    formatValue: format,
  });
  const dataColumns = columns.flatMap((c, i) => (c.hasData ? [i] : []));
  const keyboard = useChartKeyboard({ rows: palette.visible.length, columns: dataColumns.length });
  const [active, setActive] = useState<number | null>(null);
  useChartFrameWarning('LineChart', series.length);

  const onMouseMove = (event: MouseEvent<SVGSVGElement>) => {
    const px = event.clientX - event.currentTarget.getBoundingClientRect().left;
    setActive(nearestColumn(geometry.columnX, px, dataColumns));
  };
  const onMouseLeave = () => {
    setActive(null);
  };
  const focusPoint = (row: number, dataColumn: number) => {
    keyboard.setActive({ row, column: dataColumn });
    setActive(dataColumns[dataColumn] ?? null);
  };

  const activeColumn = active === null ? undefined : columns[active];
  const tipItems: ChartTooltipItem[] =
    active === null
      ? []
      : palette.visible.flatMap((s, r) => {
          const point = geometry.series[r]?.points[active];
          if (!point) return [];
          return [{ key: s.key, name: s.name, color: s.color, value: format(point.value) }];
        });
  const tipY = Math.min(
    ...geometry.series.flatMap((s) => (active === null ? [] : (s.points[active]?.y ?? []))),
  );
  const tip =
    active === null || activeColumn === undefined
      ? null
      : { title: activeColumn.label, items: tipItems, x: geometry.columnX[active] ?? 0, y: tipY };

  return {
    widthRef,
    width,
    series: palette.visible,
    columns,
    dataColumns,
    geometry,
    keyboard,
    format,
    active,
    tip,
    axes: {
      bottom: shift(geometry.xTicks, CHART_MARGIN.left),
      left: shift(geometry.yTicks, CHART_MARGIN.top),
      plotWidth: width - CHART_MARGIN.left - CHART_MARGIN.right,
      plotHeight: CHART_HEIGHT - CHART_MARGIN.top - CHART_MARGIN.bottom,
    },
    onMouseMove,
    onMouseLeave,
    focusPoint,
    blur: onMouseLeave,
  };
}

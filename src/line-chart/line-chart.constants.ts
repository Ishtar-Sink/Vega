import type { LineChartProps } from './line-chart.types';

type Variant = NonNullable<LineChartProps<unknown, string>['variant']>;

export const DEFAULT_LINE_VARIANT: Variant = 'line';
/** Raio do ponto que aparece no foco e na coluna ativa, em unidades do SVG. */
export const POINT_RADIUS = 3;
/** Máximo de rótulos no eixo de tempo; acima disso, o eixo pula colunas. */
export const MAX_TIME_LABELS = 6;

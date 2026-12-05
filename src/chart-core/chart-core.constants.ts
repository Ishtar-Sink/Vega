import type { ChartLabels, OthersKey } from './chart-core.types';

/** Textos padrão dos gráficos, em pt-br. */
export const DEFAULT_CHART_LABELS: ChartLabels = {
  showTable: 'Ver tabela',
  showChart: 'Ver gráfico',
  others: 'Outros',
  empty: 'Sem dados para mostrar',
  legend: 'Legenda',
  increase: 'Alta',
  decrease: 'Queda',
  noChange: 'Estável',
};

export const MAX_COLOR_SLOTS = 8;
export const OTHERS_KEY: OthersKey = '__others__';
export const OTHERS_COLOR = 'var(--border-strong)';

// As medidas são coordenadas do SVG, não estilo, por isso ficam aqui e não em tokens.
export const CHART_HEIGHT = 240;
// A margem direita guarda metade do último rótulo do eixo de baixo, que fica centrado na borda.
export const CHART_MARGIN = { top: 8, right: 24, bottom: 28, left: 44 } as const;
/** Distância do rótulo ao eixo, em unidades do SVG. */
export const AXIS_LABEL_GAP = 8;
export const DEFAULT_LOCALE = 'pt-BR';

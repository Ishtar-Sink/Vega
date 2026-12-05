import {
  CHART_MARGIN,
  DEFAULT_CHART_LABELS,
  MAX_COLOR_SLOTS,
  OTHERS_COLOR,
  OTHERS_KEY,
} from './chart-core.constants';

describe('chart-core constants', () => {
  it('has the default labels in Portuguese', () => {
    expect(DEFAULT_CHART_LABELS).toEqual({
      showTable: 'Ver tabela',
      showChart: 'Ver gráfico',
      others: 'Outros',
      empty: 'Sem dados para mostrar',
      legend: 'Legenda',
      increase: 'Alta',
      decrease: 'Queda',
      noChange: 'Estável',
    });
  });

  it('caps the palette at eight colors with a neutral Others', () => {
    expect(MAX_COLOR_SLOTS).toBe(8);
    expect(OTHERS_KEY).toBe('__others__');
    expect(OTHERS_COLOR).toBe('var(--border-strong)');
  });

  // Regressão: com margem direita de 8, o último rótulo do eixo de horas ("12:00") saía cortado.
  it('leaves room on the right for half of the last bottom label', () => {
    expect(CHART_MARGIN.right).toBe(24);
  });
});

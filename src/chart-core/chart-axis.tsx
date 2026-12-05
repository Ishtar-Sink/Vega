import { Fragment } from 'react';
import { AXIS_LABEL_GAP } from './chart-core.constants';
import styles from './chart-core.module.css';
import type { ChartAxisProps } from './chart-core.types';

/**
 * Eixo com grade e rótulos. `length` é o tamanho da área do gráfico no sentido das linhas de
 * grade (largura no eixo `left`, altura no `bottom`); quem usa envolve o eixo num
 * `<g transform="translate(margem)">`.
 */
export function ChartAxis({ orientation, ticks, length }: ChartAxisProps) {
  // Fora da árvore de acessibilidade: os valores já estão no nome de cada marca e na tabela.
  return (
    <g aria-hidden="true">
      {ticks.map(({ value, position }) =>
        orientation === 'left' ? (
          <Fragment key={value}>
            <line className={styles.gridLine} x1={0} x2={length} y1={position} y2={position} />
            <text
              className={styles.axisText}
              x={-AXIS_LABEL_GAP}
              y={position}
              textAnchor="end"
              dominantBaseline="middle"
            >
              {value}
            </text>
          </Fragment>
        ) : (
          <Fragment key={value}>
            <line className={styles.gridLine} x1={position} x2={position} y1={0} y2={length} />
            <text
              className={styles.axisText}
              x={position}
              y={length + AXIS_LABEL_GAP}
              textAnchor="middle"
              dominantBaseline="hanging"
            >
              {value}
            </text>
          </Fragment>
        ),
      )}
    </g>
  );
}

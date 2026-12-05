import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render } from '@testing-library/react';
import { ChartAxis } from './chart-axis';
import type { ChartAxisProps } from './chart-core.types';

const css = readFileSync(join(import.meta.dirname, 'chart-core.module.css'), 'utf8');
const block = (selector: string) =>
  new RegExp(selector.replace('.', '\\.') + '\\s*\\{([^}]*)\\}').exec(css)?.[1] ?? '';

const LEFT_TICKS = [
  { value: '0', position: 200 },
  { value: '50', position: 100 },
  { value: '100', position: 0 },
];

function renderAxis(props: ChartAxisProps) {
  return render(
    <svg>
      <ChartAxis {...props} />
    </svg>,
  );
}

describe('ChartAxis', () => {
  it('draws a label and a grid line per tick on the left axis', () => {
    const { container } = renderAxis({ orientation: 'left', length: 400, ticks: LEFT_TICKS });
    const texts = [...container.querySelectorAll('text')];
    const lines = [...container.querySelectorAll('line')];
    expect(texts.map((t) => t.textContent)).toEqual(['0', '50', '100']);
    expect(lines).toHaveLength(3);
    for (const line of lines) {
      expect(line).toHaveAttribute('x1', '0');
      expect(line).toHaveAttribute('x2', '400');
    }
    expect(lines[0]).toHaveAttribute('y1', '200');
    expect(lines[0]).toHaveAttribute('y2', '200');
    expect(texts[0]).toHaveAttribute('y', '200');
    expect(texts[0]).toHaveAttribute('x', '-8');
    expect(texts[0]).toHaveAttribute('text-anchor', 'end');
  });

  it('places bottom labels below the plot', () => {
    const { container } = renderAxis({
      orientation: 'bottom',
      length: 200,
      ticks: [{ value: 'Seg', position: 40 }],
    });
    const text = container.querySelector('text');
    const line = container.querySelector('line');
    expect(text).toHaveAttribute('x', '40');
    expect(text).toHaveAttribute('y', '208');
    expect(line).toHaveAttribute('x1', '40');
    expect(line).toHaveAttribute('x2', '40');
    expect(line).toHaveAttribute('y1', '0');
    expect(line).toHaveAttribute('y2', '200');
  });

  it('hides the axis from assistive technology', () => {
    const { container } = renderAxis({ orientation: 'left', length: 400, ticks: LEFT_TICKS });
    expect(container.querySelector('svg > g')).toHaveAttribute('aria-hidden', 'true');
  });

  it('uses text tokens for labels, never series colors', () => {
    const { container } = renderAxis({ orientation: 'left', length: 400, ticks: LEFT_TICKS });
    for (const text of container.querySelectorAll('text')) {
      expect(text).toHaveClass('axisText');
      expect(text.getAttribute('style') ?? '').not.toContain('--chart-');
    }
    const axisText = block('.axisText');
    expect(axisText).toContain('fill: var(--text-muted)');
    expect(axisText).toContain('font-family: var(--font-body)');
    expect(axisText).toContain('font-size: var(--font-size-xs)');
    expect(axisText).not.toContain('--chart-');
  });

  it('draws grid lines with the border token', () => {
    const { container } = renderAxis({ orientation: 'left', length: 400, ticks: LEFT_TICKS });
    for (const line of container.querySelectorAll('line')) {
      expect(line).toHaveClass('gridLine');
    }
    expect(block('.gridLine')).toContain('stroke: var(--border)');
  });
});

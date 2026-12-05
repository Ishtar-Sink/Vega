import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRef } from 'react';
import { render, screen, within } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { DEFAULT_CHART_LABELS } from '../chart-core/chart-core.constants';
import { defaultFormatValue } from '../chart-core/format.utils';
import { resolveSeries } from '../chart-core/series.utils';
import { ChartTooltip } from './chart-tooltip';

const css = readFileSync(join(import.meta.dirname, 'chart-tooltip.module.css'), 'utf8');

const ITEMS = [
  { key: 'leitura', name: 'Leitura', color: 'var(--chart-1)', value: '1.234' },
  { key: 'escrita', name: 'Escrita', color: 'var(--chart-2)', value: '860' },
  { key: 'revisao', name: 'Revisão', color: 'var(--chart-3)', value: '312,5' },
];

describe('ChartTooltip', () => {
  it('has no axe violations', async () => {
    const { container } = render(<ChartTooltip title="Ter" items={ITEMS} x={120} y={40} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('shows the category, the series and the values', () => {
    render(<ChartTooltip title="Ter" items={ITEMS} x={120} y={40} />);
    const tooltip = screen.getByRole('tooltip');
    expect(tooltip).toHaveTextContent('Ter');
    const rows = within(tooltip).getAllByRole('listitem');
    expect(rows).toHaveLength(3);
    ['Leitura', 'Escrita', 'Revisão'].forEach((name, i) => {
      expect(rows[i]).toHaveTextContent(name);
    });
    ['1.234', '860', '312,5'].forEach((value, i) => {
      expect(rows[i]).toHaveTextContent(value);
    });
  });

  it('shows values formatted by formatValue', () => {
    const format = defaultFormatValue();
    const items = [{ key: 'a', name: 'A', color: 'var(--chart-1)', value: format(1234.5) }];
    const { rerender } = render(<ChartTooltip title="Ter" items={items} x={0} y={0} />);
    expect(screen.getByRole('tooltip')).toHaveTextContent('1.234,5');
    const formatValue = (v: number) => String(v) + ' min';
    const minutes = [{ key: 'a', name: 'A', color: 'var(--chart-1)', value: formatValue(42) }];
    rerender(<ChartTooltip title="Ter" items={minutes} x={0} y={0} />);
    expect(screen.getByRole('tooltip')).toHaveTextContent('42 min');
  });

  it('names the overflow series with labels', () => {
    const series = Array.from({ length: 10 }, (_, i) => ({
      key: `s${String(i + 1)}`,
      name: `S${String(i + 1)}`,
    }));
    const toItems = (others: string) =>
      resolveSeries(series, [], others).all.map((s) => ({
        key: s.key,
        name: s.name,
        color: s.color,
        value: '1',
      }));
    const { rerender } = render(<ChartTooltip title="Ter" items={toItems('Others')} x={0} y={0} />);
    let rows = screen.getAllByRole('listitem');
    expect(rows[8]).toHaveTextContent('Others');
    expect(rows[8]?.querySelector<HTMLElement>('[data-swatch]')?.style.background).toBe(
      'var(--border-strong)',
    );
    rerender(<ChartTooltip title="Ter" items={toItems(DEFAULT_CHART_LABELS.others)} x={0} y={0} />);
    rows = screen.getAllByRole('listitem');
    expect(rows[8]).toHaveTextContent('Outros');
  });

  it('paints the swatch with the series color and hides it from assistive technology', () => {
    render(<ChartTooltip title="Ter" items={ITEMS} x={0} y={0} />);
    const swatch = screen.getAllByRole('listitem')[0]?.querySelector<HTMLElement>('[data-swatch]');
    expect(swatch?.style.background).toBe('var(--chart-1)');
    expect(swatch).toHaveAttribute('aria-hidden', 'true');
  });

  it('positions the tooltip at x and y', () => {
    render(<ChartTooltip title="Ter" items={ITEMS} x={120} y={40} />);
    expect(screen.getByRole('tooltip')).toHaveStyle({ left: '120px', top: '40px' });
  });

  it('uses the given id and generates one otherwise', () => {
    const { rerender } = render(<ChartTooltip id="dica" title="Ter" items={ITEMS} x={0} y={0} />);
    expect(screen.getByRole('tooltip')).toHaveAttribute('id', 'dica');
    rerender(<ChartTooltip title="Ter" items={ITEMS} x={0} y={0} />);
    expect(screen.getByRole('tooltip').id).not.toBe('');
  });

  it('describes the chart group through aria-describedby', () => {
    render(
      <div role="group" aria-label="Sessões por dia" aria-describedby="dica">
        <ChartTooltip id="dica" title="Ter" items={ITEMS} x={0} y={0} />
      </div>,
    );
    expect(
      screen.getByRole('group', { name: 'Sessões por dia', description: /Ter/ }),
    ).toBeInTheDocument();
  });

  it('has no focusable element', () => {
    render(<ChartTooltip title="Ter" items={ITEMS} x={0} y={0} />);
    const tooltip = screen.getByRole('tooltip');
    expect(tooltip.querySelectorAll('button, a, [tabindex]')).toHaveLength(0);
  });

  it('passes className, style, data attributes and ref to the tooltip', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <ChartTooltip
        ref={ref}
        className="extra"
        style={{ marginTop: '4px' }}
        data-testid="dica"
        title="Ter"
        items={ITEMS}
        x={120}
        y={40}
      />,
    );
    const tooltip = screen.getByRole('tooltip');
    expect(tooltip).toBe(ref.current);
    expect(tooltip).toHaveAttribute('data-testid', 'dica');
    expect(tooltip).toHaveClass('extra');
    expect(tooltip).toHaveStyle({ marginTop: '4px', left: '120px', top: '40px' });
  });

  it('animates only with motion tokens and stops with reduced motion', () => {
    const declarations = css.match(/(?:transition|animation):[^;]*;/g) ?? [];
    expect(declarations.length).toBeGreaterThan(0);
    declarations
      .filter((d) => !d.includes('none'))
      .forEach((d) => {
        expect(d).toContain('var(--motion-');
      });
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\)\s*\{[^}]*\{[^}]*animation:\s*none/,
    );
  });

  it('colors text only with text tokens', () => {
    expect(css).not.toContain('--chart-');
    const colors = css.match(/(?<![-\w])color:[^;]*;/g) ?? [];
    colors.forEach((c) => {
      expect(c).toMatch(/var\(--text(-muted)?\)/);
    });
    render(<ChartTooltip title="Ter" items={ITEMS} x={0} y={0} />);
    const tooltip = screen.getByRole('tooltip');
    tooltip.querySelectorAll<HTMLElement>('[data-name], [data-value], p').forEach((el) => {
      expect(el.style.color).toBe('');
    });
  });
});

import { createRef } from 'react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { CHART_HEIGHT, CHART_MARGIN } from '../chart-core/chart-core.constants';
import { ChartFrameContext } from '../chart-core/chart-frame-context';
import { linearScale, niceDomain } from '../chart-core/scale.utils';
import { mockResizeObserver, restoreResizeObserver } from '../test/chart';
import { ScatterChart } from './scatter-chart';

interface Row {
  s: string;
  x: number;
  y: number;
}
const series = [
  { key: 'a', name: 'Série A' },
  { key: 'b', name: 'Série B' },
];
const data: Row[] = [
  { s: 'a', x: 10, y: 10 },
  { s: 'b', x: 5, y: 2 },
  { s: 'a', x: 0, y: 0 },
  { s: 'b', x: 2, y: 8 },
];
const x = (d: Row) => d.x;
const y = (d: Row) => d.y;
const seriesOf = (d: Row) => d.s;
const LABEL = 'Tempo por tamanho';

const circles = (container: Element) => [...container.querySelectorAll('circle')];
const points = () => within(screen.getByRole('group', { name: LABEL })).getAllByRole('img');
const named = (name: string) => screen.getByRole('img', { name });

function many(count: number) {
  const list = Array.from({ length: count }, (_, i) => ({
    key: 's' + String(i + 1),
    name: 'Agente ' + String(i + 1),
  }));
  const rows = list.map((s, i) => ({ s: s.key, x: i + 1, y: i + 1 }));
  return { list, rows };
}

let resize: ReturnType<typeof mockResizeObserver>;
beforeEach(() => {
  resize = mockResizeObserver(480);
});
afterEach(restoreResizeObserver);

const base = { 'aria-label': LABEL, data, series, x, y, seriesOf };

describe('ScatterChart', () => {
  it('has no axe violations', async () => {
    const { container } = render(<ScatterChart {...base} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('places the points by the scales with the series colors', () => {
    const { container } = render(<ScatterChart {...base} />);
    const cx = linearScale(niceDomain(0, 10), [CHART_MARGIN.left, 480 - CHART_MARGIN.right]);
    const cy = linearScale(niceDomain(0, 10), [
      CHART_HEIGHT - CHART_MARGIN.bottom,
      CHART_MARGIN.top,
    ]);
    expect(circles(container)).toHaveLength(4);
    for (const row of data) {
      const name = `${row.s === 'a' ? 'Série A' : 'Série B'}, ${String(row.x)}: ${String(row.y)}`;
      const el = named(name);
      expect(Number(el.getAttribute('cx'))).toBeCloseTo(cx.map(row.x), 1);
      expect(Number(el.getAttribute('cy'))).toBeCloseTo(cy.map(row.y), 1);
      expect(el).toHaveStyle({ fill: row.s === 'a' ? 'var(--chart-1)' : 'var(--chart-2)' });
      expect(el).toHaveAttribute('data-series', row.s);
    }
  });

  it('puts the points beyond eight series into Others', () => {
    const { list, rows } = many(10);
    const { container } = render(
      <ScatterChart {...base} data={rows} series={list} seriesOf={(d) => d.s} />,
    );
    const all = circles(container);
    expect(all).toHaveLength(10);
    all.slice(0, 8).forEach((el, i) => {
      expect(el).toHaveStyle({ fill: 'var(--chart-' + String(i + 1) + ')' });
    });
    for (const el of all.slice(8)) {
      expect(el).toHaveAttribute('data-series', '__others__');
      expect(el).toHaveStyle({ fill: 'var(--border-strong)' });
      expect(el.getAttribute('aria-label')).toMatch(/^Outros, /);
    }
  });

  it('walks the points in x order with the arrow keys', async () => {
    const user = userEvent.setup();
    render(
      <>
        <ScatterChart {...base} />
        <button type="button">Depois</button>
      </>,
    );
    const [p0, p2, p5, p10] = points();
    expect(points().filter((el) => el.getAttribute('tabindex') === '0')).toEqual([p0]);
    await user.tab();
    expect(p0).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(p2).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(p5).toHaveFocus();
    await user.keyboard('{End}');
    expect(p10).toHaveFocus();
    await user.keyboard('{Home}');
    expect(p0).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Depois' })).toHaveFocus();
  });

  it('opens the tooltip on focus and on hover', () => {
    const { container } = render(<ScatterChart {...base} />);
    const [p0, , p5] = points();
    if (!p0 || !p5) throw new Error('sem pontos');
    fireEvent.focus(p0);
    const tip = screen.getByRole('tooltip');
    expect(tip).toHaveTextContent('Série A');
    expect(tip).toHaveTextContent('0');
    expect(container.querySelector('svg')).toHaveAttribute('aria-describedby', tip.id);
    fireEvent.blur(p0);
    expect(screen.queryByRole('tooltip')).toBeNull();
    fireEvent.mouseEnter(p5);
    expect(screen.getByRole('tooltip')).toHaveTextContent('Série B');
    expect(screen.getByRole('tooltip')).toHaveTextContent('2');
    fireEvent.mouseLeave(p5);
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('hides the points of hidden series', () => {
    const { container } = render(<ScatterChart {...base} hiddenKeys={['a']} />);
    const all = circles(container);
    expect(all).toHaveLength(2);
    for (const el of all) expect(el).toHaveStyle({ fill: 'var(--chart-2)' });
  });

  it('accepts labels and formatValue', () => {
    const { list, rows } = many(10);
    render(
      <ScatterChart
        {...base}
        data={rows}
        series={list}
        seriesOf={(d) => d.s}
        labels={{ others: 'Demais' }}
        formatValue={(v) => String(v) + ' s'}
      />,
    );
    const name = points()[8]?.getAttribute('aria-label') ?? '';
    expect(name.startsWith('Demais, ')).toBe(true);
    expect(name.endsWith(' s')).toBe(true);
  });

  it('follows the container width', () => {
    const { container } = render(<ScatterChart {...base} />);
    expect(container.querySelector('svg')).toHaveAttribute('width', '480');
    resize.resize(320);
    expect(container.querySelector('svg')).toHaveAttribute('width', '320');
    const last = named('Série A, 10: 10');
    expect(Number(last.getAttribute('cx'))).toBeCloseTo(320 - CHART_MARGIN.right, 1);
    resize.resize(0);
    expect(container.querySelector('svg')).toBeNull();
  });

  it('warns outside a ChartFrame', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const { container, unmount } = render(<ScatterChart {...base} />);
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('ScatterChart: com duas ou mais séries'),
    );
    expect(screen.queryByRole('list')).toBeNull();
    expect(container.querySelector('svg')).not.toBeNull();
    unmount();
    warn.mockClear();
    render(
      <ChartFrameContext.Provider value={{ inFrame: true }}>
        <ScatterChart {...base} />
      </ChartFrameContext.Provider>,
    );
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('never paints text with a series color', () => {
    const { container } = render(<ScatterChart {...base} />);
    for (const text of container.querySelectorAll('text')) {
      expect(text.getAttribute('style') ?? '').not.toContain('--chart-');
      expect(text.getAttribute('fill') ?? '').not.toContain('--chart-');
    }
  });

  it('animates only with motion tokens and stops with reduced motion', () => {
    const own = readFileSync(join(import.meta.dirname, 'scatter-chart.module.css'), 'utf8');
    const declarations = own.match(/(transition|animation):[^;]+;/g) ?? [];
    expect(declarations.length).toBeGreaterThan(0);
    for (const d of declarations.filter((x) => !x.includes('none'))) {
      expect(d).toContain('var(--motion-');
      expect(d).not.toMatch(/\d\s*m?s\b/);
    }
    expect(own).toMatch(
      /@media \(prefers-reduced-motion: reduce\)\s*\{[^}]*\{[^}]*transition:\s*none/,
    );
  });

  it('passes className, style, data attributes and ref to the root', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <ScatterChart
        {...base}
        ref={ref}
        className="extra"
        style={{ marginTop: 4 }}
        data-testid="raiz"
      />,
    );
    const root = screen.getByTestId('raiz');
    expect(root).toHaveClass('extra');
    expect(root).toHaveStyle({ marginTop: '4px' });
    expect(ref.current).toBe(root);
  });
});

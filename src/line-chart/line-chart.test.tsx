import { createRef } from 'react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { ChartFrameContext } from '../chart-core/chart-frame-context';
import { mockResizeObserver, restoreResizeObserver } from '../test/chart';
import { LineChart } from './line-chart';

const S = [
  { key: 'a', name: 'Leitura' },
  { key: 'b', name: 'Escrita' },
  { key: 'c', name: 'Revisão' },
] as const;
type Key = 'a' | 'b' | 'c';
const D = [
  { t: 1, a: 4, b: 1, c: 2 },
  { t: 2, a: 3, b: 2, c: 2 },
  { t: 3, a: 5, b: 1, c: 3 },
  { t: 4, a: 2, b: 4, c: 3 },
];
type Row = (typeof D)[number];
const value = (d: Row, k: Key) => d[k];
const byT = (d: Row) => d.t;
const LABEL = 'Horas por dia';

const point = (container: Element, row: number, column: number) => {
  const el = container.querySelector(
    `[data-row="${String(row)}"][data-column="${String(column)}"]`,
  );
  if (!el) throw new Error('sem ponto');
  return el;
};
const num = (el: Element, name: string) => Number(el.getAttribute(name));
const line = (container: Element, key: string) => container.querySelector(`[data-line="${key}"]`);
const lineStyle = (el: Element | null) => (el as SVGElement | null)?.style;

let observer: ReturnType<typeof mockResizeObserver>;
const tz = process.env.TZ;

beforeAll(() => {
  process.env.TZ = 'America/Sao_Paulo';
});
afterAll(() => {
  process.env.TZ = tz;
});
beforeEach(() => {
  observer = mockResizeObserver(480);
});
afterEach(restoreResizeObserver);

describe('LineChart', () => {
  it('has no axe violations', async () => {
    const plain = render(
      <LineChart aria-label={LABEL} data={D} series={S} x={byT} value={value} variant="line" />,
    );
    expect(await axe(plain.container)).toHaveNoViolations();
    plain.unmount();
    const stacked = render(
      <LineChart
        aria-label={LABEL}
        data={D}
        series={S}
        x={byT}
        value={value}
        variant="stacked-area"
      />,
    );
    expect(await axe(stacked.container)).toHaveNoViolations();
  });

  it('names the chart as a group', () => {
    render(<LineChart aria-label={LABEL} data={D} series={S} x={byT} value={value} />);
    expect(screen.getByRole('group', { name: LABEL }).tagName.toLowerCase()).toBe('svg');
  });

  it('draws one line per series', () => {
    const { container } = render(
      <LineChart aria-label={LABEL} data={D} series={S} x={byT} value={value} />,
    );
    const lines = [...container.querySelectorAll('[data-line]')];
    expect(lines).toHaveLength(3);
    expect(lines.map((l) => lineStyle(l)?.stroke)).toEqual([
      'var(--chart-1)',
      'var(--chart-2)',
      'var(--chart-3)',
    ]);
    for (const l of lines) expect(l.getAttribute('d')?.match(/M/g)).toHaveLength(1);
    expect(container.querySelector('[data-area]')).toBeNull();
  });

  it('fills the area under each line', () => {
    const { container } = render(
      <LineChart aria-label={LABEL} data={D} series={S} x={byT} value={value} variant="area" />,
    );
    const areas = [...container.querySelectorAll('[data-area]')];
    expect(areas).toHaveLength(3);
    areas.forEach((area, i) => {
      expect(area.getAttribute('class')).toMatch(/area/);
      expect(lineStyle(area)?.fill).toBe(`var(--chart-${String(i + 1)})`);
    });
    expect(num(point(container, 1, 0), 'cy')).toBeGreaterThan(num(point(container, 0, 0), 'cy'));
  });

  it('stacks the areas', () => {
    const { container } = render(
      <LineChart
        aria-label={LABEL}
        data={D}
        series={S}
        x={byT}
        value={value}
        variant="stacked-area"
      />,
    );
    expect(container.querySelectorAll('[data-area]')).toHaveLength(3);
    expect(num(point(container, 1, 0), 'cy')).toBeLessThan(num(point(container, 0, 0), 'cy'));
  });

  it('shows the guide line and the tooltip of the nearest x on mouse move', () => {
    const { container } = render(
      <LineChart
        aria-label={LABEL}
        data={D}
        series={S}
        x={byT}
        value={value}
        formatValue={(v) => String(v) + ' h'}
      />,
    );
    const svg = screen.getByRole('group', { name: LABEL });
    vi.spyOn(svg, 'getBoundingClientRect').mockReturnValue({
      left: 100,
      top: 0,
      right: 580,
      bottom: 240,
      width: 480,
      height: 240,
      x: 100,
      y: 0,
      toJSON: () => ({}),
    });
    const c2 = num(point(container, 0, 2), 'cx');
    const c3 = num(point(container, 0, 3), 'cx');
    fireEvent.mouseMove(svg, { clientX: 100 + (c2 + c3) / 2 - 1 });
    const guide = container.querySelector<SVGElement>('[data-guide]');
    expect(guide?.style.transform).toBe('translateX(' + String(c2) + 'px)');
    const tooltip = screen.getByRole('tooltip');
    expect(tooltip.querySelector('p')).toHaveTextContent(/^3$/);
    for (const text of ['Leitura', '5 h', 'Escrita', '1 h', 'Revisão', '3 h']) {
      expect(within(tooltip).getAllByText(text).length).toBeGreaterThan(0);
    }
    expect(point(container, 0, 2).getAttribute('class')).toMatch(/pointActive/);
    fireEvent.mouseMove(svg, { clientX: 100 + (c2 + c3) / 2 + 1 });
    expect(container.querySelector<SVGElement>('[data-guide]')?.style.transform).toBe(
      'translateX(' + String(c3) + 'px)',
    );
    expect(screen.getByRole('tooltip').querySelector('p')).toHaveTextContent(/^4$/);
    fireEvent.mouseLeave(svg);
    expect(container.querySelector('[data-guide]')).toBeNull();
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('groups the ninth series on into Outros summed per x', () => {
    const many = Array.from({ length: 10 }, (_, i) => ({
      key: 's' + String(i),
      name: 'S' + String(i),
    }));
    const data = [{ t: 1 }, { t: 2 }];
    const { container } = render(
      <LineChart
        aria-label={LABEL}
        data={data}
        series={many}
        x={(d) => d.t}
        value={(d, k) => d.t * (Number(k.slice(1)) + 1)}
      />,
    );
    expect(container.querySelectorAll('[data-line]')).toHaveLength(9);
    expect(lineStyle(line(container, '__others__'))?.stroke).toBe('var(--border-strong)');
    expect(screen.getByRole('img', { name: 'Outros, 1: 19' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Outros, 2: 38' })).toBeInTheDocument();
  });

  it('breaks the line at a missing hour on a regular axis', () => {
    const hours = [8, 9, 11, 12].map((h) => ({ t: new Date(2026, 11, 5, h), a: h }));
    const props = {
      'aria-label': LABEL,
      data: hours,
      series: [S[0]],
      x: (d: (typeof hours)[number]) => d.t,
      value: (d: (typeof hours)[number]) => d.a,
      timeBucket: 'hour' as const,
    };
    const { container, unmount } = render(<LineChart {...props} />);
    expect(line(container, 'a')?.getAttribute('d')?.match(/M/g)).toHaveLength(2);
    expect(container.querySelectorAll('[data-series]')).toHaveLength(4);
    const texts = [...container.querySelectorAll('svg text')].map((t) => t.textContent);
    expect(texts).toContain('10:00');
    const cx = (column: number) => num(point(container, 0, column), 'cx');
    expect(cx(2) - cx(1)).toBeCloseTo(2 * (cx(1) - cx(0)), 5);
    unmount();
    const area = render(<LineChart {...props} variant="area" />);
    expect(
      area.container.querySelector('[data-area]')?.getAttribute('d')?.match(/M/g),
    ).toHaveLength(2);
  });

  it('moves between points with the keyboard and opens the tooltip on focus', async () => {
    const user = userEvent.setup();
    render(
      <>
        <LineChart aria-label={LABEL} data={D} series={S} x={byT} value={value} />
        <button type="button">Depois</button>
      </>,
    );
    await user.tab();
    expect(screen.getByRole('img', { name: 'Leitura, 1: 4' })).toHaveFocus();
    expect(screen.getByRole('tooltip').querySelector('p')).toHaveTextContent(/^1$/);
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('img', { name: 'Leitura, 2: 3' })).toHaveFocus();
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('img', { name: 'Escrita, 2: 2' })).toHaveFocus();
    await user.keyboard('{End}');
    expect(screen.getByRole('img', { name: 'Escrita, 4: 4' })).toHaveFocus();
    await user.keyboard('{Home}');
    expect(screen.getByRole('img', { name: 'Escrita, 1: 1' })).toHaveFocus();
    expect(document.querySelectorAll('[data-series][tabindex="0"]')).toHaveLength(1);
    await user.tab();
    expect(screen.getByRole('button', { name: 'Depois' })).toHaveFocus();
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('hides series in hiddenKeys without changing the other colors', () => {
    const { container } = render(
      <LineChart aria-label={LABEL} data={D} series={S} x={byT} value={value} hiddenKeys={['a']} />,
    );
    expect(line(container, 'a')).toBeNull();
    expect(lineStyle(line(container, 'b'))?.stroke).toBe('var(--chart-2)');
  });

  it('warns outside a ChartFrame with two or more series', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const outside = render(
      <LineChart aria-label={LABEL} data={D} series={S} x={byT} value={value} />,
    );
    expect(warn).toHaveBeenCalledWith(expect.stringMatching(/LineChart.*ChartFrame/));
    expect(screen.queryByRole('list')).toBeNull();
    outside.unmount();
    warn.mockClear();
    const inside = render(
      <ChartFrameContext.Provider value={{ inFrame: true }}>
        <LineChart aria-label={LABEL} data={D} series={S} x={byT} value={value} />
      </ChartFrameContext.Provider>,
    );
    inside.unmount();
    render(<LineChart aria-label={LABEL} data={D} series={[S[0]]} x={byT} value={value} />);
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('follows the container width', () => {
    render(<LineChart aria-label={LABEL} data={D} series={[S[0]]} x={byT} value={value} />);
    expect(screen.getByRole('group', { name: LABEL })).toHaveAttribute('width', '480');
    act(() => {
      observer.resize(320);
    });
    expect(screen.getByRole('group', { name: LABEL })).toHaveAttribute('width', '320');
  });

  it('draws nothing while the container has no width', () => {
    mockResizeObserver(0);
    render(<LineChart aria-label={LABEL} data={D} series={[S[0]]} x={byT} value={value} />);
    expect(screen.queryByRole('group')).toBeNull();
  });

  it('passes className, style, data attributes and ref to the root', () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <LineChart
        ref={ref}
        aria-label={LABEL}
        data={D}
        series={[S[0]]}
        x={byT}
        value={value}
        className="extra"
        style={{ marginTop: '4px' }}
        data-testid="raiz"
      />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.tagName).toBe('DIV');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('extra');
    expect(root.style.marginTop).toBe('4px');
    expect(root).toHaveAttribute('data-testid', 'raiz');
  });

  it('animates only with motion tokens and stops with reduced motion', () => {
    const own = readFileSync(join(import.meta.dirname, 'line-chart.module.css'), 'utf8');
    for (const [, , declared] of own.matchAll(/(transition|animation):\s*([^;]+);/g)) {
      const rest = (declared ?? '').replace(/var\(--motion-[a-z0-9-]+\)/g, '').split(/[\s,]+/);
      expect(rest.filter(Boolean).every((word) => /^[a-z-]+$/.test(word))).toBe(true);
    }
    expect(own).toMatch(
      /@media \(prefers-reduced-motion: reduce\)\s*\{[^}]*\{[^}]*transition:\s*none/,
    );
  });

  it('never paints text with a series color', () => {
    const { container } = render(
      <LineChart aria-label={LABEL} data={D} series={S} x={byT} value={value} />,
    );
    for (const text of container.querySelectorAll('text')) {
      expect(text.getAttribute('fill') ?? '').not.toContain('--chart-');
      expect(text.getAttribute('style') ?? '').not.toContain('--chart-');
    }
    const own = readFileSync(join(import.meta.dirname, 'line-chart.module.css'), 'utf8');
    expect(own).not.toContain('--chart-');
  });
});

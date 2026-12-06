import { createRef } from 'react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { ChartFrameContext } from '../chart-core/chart-frame-context';
import { mockResizeObserver, restoreResizeObserver } from '../test/chart';
import { BarChart } from './bar-chart';

const S = [
  { key: 'a', name: 'Leitura' },
  { key: 'b', name: 'Escrita' },
  { key: 'c', name: 'Revisão' },
] as const;
const D = [
  { k: 'Seg', a: 4, b: 2, c: 1 },
  { k: 'Ter', a: 3, b: 3, c: 2 },
  { k: 'Qua', a: 5, b: 1, c: 2 },
  { k: 'Qui', a: 2, b: 4, c: 3 },
];
const value = (d: (typeof D)[number], k: 'a' | 'b' | 'c') => d[k];
const byText = (d: (typeof D)[number]) => d.k;
const LABEL = 'Horas por dia';

const marks = (container: Element) => [...container.querySelectorAll('[data-series]')];
const attr = (el: Element, name: string) => Number(el.getAttribute(name));
const fillOf = (el: Element) => (el as SVGElement).style.fill;

const along = { vertical: 'x', horizontal: 'y' } as const;
const size = { vertical: 'height', horizontal: 'width' } as const;
const thickness = { vertical: 'width', horizontal: 'height' } as const;
const base = { vertical: 'y', horizontal: 'x' } as const;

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

describe('BarChart', () => {
  it('has no axe violations', async () => {
    const stacked = render(
      <BarChart aria-label={LABEL} data={D} series={S} x={byText} value={value} layout="stacked" />,
    );
    expect(await axe(stacked.container)).toHaveNoViolations();
    stacked.unmount();
    const grouped = render(
      <BarChart
        aria-label={LABEL}
        data={D}
        series={S}
        x={byText}
        value={value}
        layout="grouped"
        orientation="horizontal"
      />,
    );
    expect(await axe(grouped.container)).toHaveNoViolations();
  });

  it('names the chart as a group', () => {
    render(<BarChart aria-label={LABEL} data={D} series={[S[0]]} x={byText} value={value} />);
    expect(screen.getByRole('group', { name: LABEL }).tagName.toLowerCase()).toBe('svg');
  });

  it('paints series 1 with the chart-1 variable', () => {
    const { container } = render(
      <BarChart aria-label={LABEL} data={D} series={S} x={byText} value={value} layout="stacked" />,
    );
    const first = container.querySelector('[data-series="a"]');
    if (!first) throw new Error('sem marca');
    expect(fillOf(first)).toBe('var(--chart-1)');
    expect(first.getAttribute('style')).not.toMatch(/#|rgb|hsl/);
    const tokens = readFileSync(join(import.meta.dirname, '../theme/tokens.css'), 'utf8');
    expect(tokens).toMatch(/\[data-theme='light'\]\s*\{[^}]*--chart-1:/);
    expect(tokens).toMatch(/\[data-theme='dark'\]\s*\{[^}]*--chart-1:/);
  });

  it('groups the ninth series on into Outros summed per category', () => {
    const series = Array.from({ length: 10 }, (_, i) => ({
      key: `s${String(i + 1)}`,
      name: `Série ${String(i + 1)}`,
    }));
    const data = [
      { k: 'A', m: 1 },
      { k: 'B', m: 2 },
    ];
    const read = (d: (typeof data)[number], key: string) => d.m * Number(key.slice(1));
    const props = {
      'aria-label': LABEL,
      data,
      series,
      x: (d: (typeof data)[number]) => d.k,
      value: read,
      layout: 'stacked' as const,
    };
    const { container, rerender } = render(<BarChart {...props} />);
    const keys = new Set(marks(container).map((m) => m.getAttribute('data-series')));
    expect(keys.size).toBe(9);
    for (let i = 1; i <= 8; i += 1) {
      const mark = container.querySelector(`[data-series="s${String(i)}"]`);
      if (!mark) throw new Error('sem marca');
      expect(fillOf(mark)).toBe(`var(--chart-${String(i)})`);
    }
    const others = container.querySelector('[data-series="__others__"]');
    if (!others) throw new Error('sem Outros');
    expect(fillOf(others)).toBe('var(--border-strong)');
    expect(screen.getByRole('img', { name: 'Outros, A: 19' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Outros, B: 38' })).toBeInTheDocument();
    rerender(<BarChart {...props} labels={{ others: 'Demais' }} />);
    expect(screen.getByRole('img', { name: 'Demais, A: 19' })).toBeInTheDocument();
  });

  it.each(['vertical', 'horizontal'] as const)('draws single bars %s', (orientation) => {
    const { container } = render(
      <BarChart
        aria-label={LABEL}
        data={D}
        series={[S[0]]}
        x={byText}
        value={value}
        orientation={orientation}
      />,
    );
    const all = marks(container);
    expect(all).toHaveLength(4);
    const positions = all.map((m) => attr(m, along[orientation]));
    expect(positions).toEqual([...positions].sort((p, q) => p - q));
    const [seg, , qua] = all;
    if (!seg || !qua) throw new Error('faltam barras');
    expect(attr(qua, size[orientation]) / attr(seg, size[orientation])).toBeCloseTo(1.25, 2);
    const bases = all.map((m) =>
      orientation === 'vertical' ? attr(m, 'y') + attr(m, 'height') : attr(m, 'x'),
    );
    expect(new Set(bases).size).toBe(1);
  });

  it.each(['vertical', 'horizontal'] as const)('draws stacked bars %s', (orientation) => {
    const { container } = render(
      <BarChart
        aria-label={LABEL}
        data={D}
        series={S}
        x={byText}
        value={value}
        layout="stacked"
        orientation={orientation}
      />,
    );
    expect(marks(container)).toHaveLength(12);
    for (let column = 0; column < 4; column += 1) {
      const stack = marks(container).filter((m) => attr(m, 'data-column') === column);
      expect(new Set(stack.map((m) => attr(m, along[orientation]))).size).toBe(1);
      expect(new Set(stack.map((m) => attr(m, thickness[orientation]))).size).toBe(1);
      for (let r = 0; r < 2; r += 1) {
        const lower = stack.find((m) => attr(m, 'data-row') === r);
        const upper = stack.find((m) => attr(m, 'data-row') === r + 1);
        if (!lower || !upper) throw new Error('faltam barras');
        if (orientation === 'vertical') {
          expect(attr(upper, 'y') + attr(upper, 'height')).toBeCloseTo(attr(lower, 'y'), 5);
        } else {
          expect(attr(upper, 'x')).toBeCloseTo(attr(lower, 'x') + attr(lower, 'width'), 5);
        }
      }
    }
  });

  it.each(['vertical', 'horizontal'] as const)('draws grouped bars %s', (orientation) => {
    const props = {
      'aria-label': LABEL,
      data: D,
      series: S,
      x: byText,
      value,
      orientation,
    };
    const { container, rerender } = render(<BarChart {...props} layout="grouped" />);
    const grouped = marks(container);
    expect(grouped).toHaveLength(12);
    for (let column = 0; column < 4; column += 1) {
      const group = grouped
        .filter((m) => attr(m, 'data-column') === column)
        .sort((p, q) => attr(p, 'data-row') - attr(q, 'data-row'));
      const positions = group.map((m) => attr(m, along[orientation]));
      expect(positions).toEqual([...positions].sort((p, q) => p - q));
      expect(new Set(group.map((m) => attr(m, thickness[orientation]))).size).toBe(1);
      const bases = group.map((m) =>
        orientation === 'vertical' ? attr(m, 'y') + attr(m, 'height') : attr(m, base[orientation]),
      );
      expect(new Set(bases).size).toBe(1);
    }
    const shape = (list: Element[]) =>
      list.map((m) => ['x', 'y', 'width', 'height'].map((name) => m.getAttribute(name)));
    const groupedShape = shape(grouped);
    rerender(<BarChart {...props} layout="single" />);
    expect(shape(marks(container))).toEqual(groupedShape);
  });

  it('keeps a regular day axis', () => {
    const data = [1, 2, 4].map((day) => ({ t: new Date(2026, 11, day), a: day, b: 0, c: 0 }));
    const { container } = render(
      <BarChart
        aria-label={LABEL}
        data={data}
        series={[S[0]]}
        x={(d) => d.t}
        value={(d, k) => d[k]}
        timeBucket="day"
      />,
    );
    const all = marks(container);
    expect(all).toHaveLength(3);
    const texts = [...container.querySelectorAll('text')].map((t) => t.textContent);
    const days = ['01/12', '02/12', '03/12', '04/12'];
    expect(texts.filter((t) => days.includes(t))).toEqual(days);
    const [d1, d2, d4] = all.map((m) => attr(m, 'x'));
    if (d1 === undefined || d2 === undefined || d4 === undefined) throw new Error('faltam barras');
    expect(d4 - d2).toBeCloseTo(2 * (d2 - d1), 5);
  });

  it('leaves a missing hour empty on a regular axis', () => {
    const data = [8, 9, 11].map((h) => ({ t: new Date(2026, 11, 5, h), a: h, b: 0, c: 0 }));
    const hours = ['08:00', '09:00', '10:00', '11:00'];
    for (const orientation of ['vertical', 'horizontal'] as const) {
      const { container, unmount } = render(
        <BarChart
          aria-label={LABEL}
          data={data}
          series={[S[0]]}
          x={(d) => d.t}
          value={(d, k) => d[k]}
          timeBucket="hour"
          orientation={orientation}
        />,
      );
      const all = marks(container);
      expect(all).toHaveLength(3);
      const texts = [...container.querySelectorAll('text')].map((t) => t.textContent);
      expect(texts.filter((t) => hours.includes(t))).toEqual(hours);
      expect(container.querySelector('[data-category="10:00"]')).toBeNull();
      const [h8, h9, h11] = all.map((m) => attr(m, along[orientation]));
      if (h8 === undefined || h9 === undefined || h11 === undefined) throw new Error('faltam');
      expect(h11 - h9).toBeCloseTo(2 * (h9 - h8), 5);
      unmount();
    }
  });

  it('stacks negative values below zero', () => {
    const data = [{ k: 'Seg', a: 3, b: -2, c: 4 }];
    const { container } = render(
      <BarChart
        aria-label={LABEL}
        data={data}
        series={S}
        x={byText}
        value={value}
        layout="stacked"
      />,
    );
    const [a, b, c] = ['a', 'b', 'c'].map((k) => container.querySelector(`[data-series="${k}"]`));
    if (!a || !b || !c) throw new Error('faltam barras');
    for (const m of [a, b, c]) expect(attr(m, 'height')).toBeGreaterThan(0);
    expect(attr(b, 'y')).toBeCloseTo(attr(a, 'y') + attr(a, 'height'), 5);
    expect(attr(c, 'y') + attr(c, 'height')).toBeCloseTo(attr(a, 'y'), 5);
  });

  it('shows the tooltip on hover with formatted values', async () => {
    // Nos testes as classes não têm escopo: o `.root` da dica (`pointer-events: none`) cai na raiz.
    const user = userEvent.setup({ pointerEventsCheck: 0 });
    render(
      <BarChart
        aria-label={LABEL}
        data={D}
        series={S}
        x={byText}
        value={value}
        layout="stacked"
        formatValue={(v) => String(v) + ' h'}
      />,
    );
    const mark = screen.getByRole('img', { name: 'Leitura, Ter: 3 h' });
    await user.hover(mark);
    const tooltip = screen.getByRole('tooltip');
    for (const text of ['Ter', 'Leitura', 'Escrita', 'Revisão', '3 h', '2 h']) {
      expect(tooltip).toHaveTextContent(text);
    }
    expect(screen.getByRole('group', { name: LABEL })).toHaveAttribute(
      'aria-describedby',
      tooltip.id,
    );
    await user.unhover(mark);
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('moves between marks with the keyboard and opens the tooltip on focus', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <>
        <BarChart
          aria-label={LABEL}
          data={D}
          series={S}
          x={byText}
          value={value}
          layout="stacked"
        />
        <button type="button">Depois</button>
      </>,
    );
    await user.tab();
    expect(screen.getByRole('img', { name: 'Leitura, Seg: 4' })).toHaveFocus();
    expect(screen.getByRole('tooltip')).toHaveTextContent('Seg');
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('img', { name: 'Leitura, Ter: 3' })).toHaveFocus();
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('img', { name: 'Escrita, Ter: 3' })).toHaveFocus();
    await user.keyboard('{End}');
    expect(screen.getByRole('img', { name: 'Escrita, Qui: 4' })).toHaveFocus();
    expect(screen.getByRole('tooltip')).toHaveTextContent('Qui');
    expect(container.querySelectorAll('[tabindex="0"]')).toHaveLength(1);
    await user.tab();
    expect(screen.getByRole('button', { name: 'Depois' })).toHaveFocus();
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('hides series in hiddenKeys without changing the other colors', () => {
    const { container } = render(
      <BarChart
        aria-label={LABEL}
        data={D}
        series={S}
        x={byText}
        value={value}
        hiddenKeys={['a']}
      />,
    );
    expect(container.querySelector('[data-series="a"]')).toBeNull();
    const b = container.querySelector('[data-series="b"]');
    if (!b) throw new Error('sem marca');
    expect(fillOf(b)).toBe('var(--chart-2)');
  });

  it('warns outside a ChartFrame with two or more series', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const two = render(
      <BarChart aria-label={LABEL} data={D} series={S.slice(0, 2)} x={byText} value={value} />,
    );
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('BarChart'));
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('ChartFrame'));
    expect(screen.queryByRole('list')).toBeNull();
    two.unmount();
    warn.mockClear();
    const framed = render(
      <ChartFrameContext.Provider value={{ inFrame: true }}>
        <BarChart aria-label={LABEL} data={D} series={S.slice(0, 2)} x={byText} value={value} />
      </ChartFrameContext.Provider>,
    );
    framed.unmount();
    render(<BarChart aria-label={LABEL} data={D} series={[S[0]]} x={byText} value={value} />);
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('follows the container width', () => {
    const { container, unmount } = render(
      <BarChart aria-label={LABEL} data={D} series={[S[0]]} x={byText} value={value} />,
    );
    const svg = () => container.querySelector('svg');
    expect(svg()).toHaveAttribute('width', '480');
    observer.resize(320);
    expect(svg()).toHaveAttribute('width', '320');
    unmount();
    mockResizeObserver(0);
    render(<BarChart aria-label={LABEL} data={D} series={[S[0]]} x={byText} value={value} />);
    expect(screen.queryByRole('group')).toBeNull();
  });

  it('passes className, style, data attributes and ref to the root', () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <BarChart
        ref={ref}
        aria-label={LABEL}
        data={D}
        series={[S[0]]}
        x={byText}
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
    const own = readFileSync(join(import.meta.dirname, 'bar-chart.module.css'), 'utf8');
    const core = readFileSync(
      join(import.meta.dirname, '../chart-core/chart-core.module.css'),
      'utf8',
    );
    for (const css of [own, core]) {
      for (const [, , declared] of css.matchAll(/(transition|animation):\s*([^;]+);/g)) {
        const rest = (declared ?? '').replace(/var\(--motion-[a-z0-9-]+\)/g, '').split(/[\s,]+/);
        expect(rest.filter(Boolean).every((word) => /^[a-z-]+$/.test(word))).toBe(true);
      }
    }
    expect(own + core).toMatch(
      /@media \(prefers-reduced-motion: reduce\)\s*\{[^}]*\{[^}]*(transition|animation):\s*none/,
    );
    const { container } = render(
      <BarChart aria-label={LABEL} data={D} series={S} x={byText} value={value} layout="stacked" />,
    );
    const all = marks(container);
    expect(all.length).toBeGreaterThan(0);
    for (const m of all) expect(m.getAttribute('class')).toMatch(/mark/);
  });

  it('never paints text with a series color', () => {
    const { container } = render(
      <BarChart aria-label={LABEL} data={D} series={S} x={byText} value={value} layout="stacked" />,
    );
    for (const text of container.querySelectorAll('text')) {
      expect(text.getAttribute('fill') ?? '').not.toContain('--chart-');
      expect(text.getAttribute('style') ?? '').not.toContain('--chart-');
    }
    const own = readFileSync(join(import.meta.dirname, 'bar-chart.module.css'), 'utf8');
    expect(own).not.toContain('--chart-');
  });
});

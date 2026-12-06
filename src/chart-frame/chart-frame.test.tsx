import { createRef } from 'react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen, within } from '@testing-library/react';
import userEvent, { PointerEventsCheckLevel } from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import type { ChartSeries } from '../chart-core/chart-core.types';
import { BarChart } from '../bar-chart/bar-chart';
import { DonutChart } from '../donut-chart/donut-chart';
import { mockResizeObserver, restoreResizeObserver } from '../test/chart';
import { ChartFrame } from './chart-frame';
import type { ChartFrameColumn, ChartFrameProps } from './chart-frame';

const css = readFileSync(join(import.meta.dirname, 'chart-frame.module.css'), 'utf8');

type Key = 'a' | 'b' | 'c';
type Row = { day: string; a: number; b: number; c: number };

const DATA: Row[] = [
  { day: 'seg', a: 12, b: 5, c: 8 },
  { day: 'ter', a: 9, b: 7, c: 4 },
  { day: 'qua', a: 14, b: 3, c: 6 },
  { day: 'qui', a: 6, b: 9, c: 10 },
];
const SWAPPED: Row[] = [
  { day: 'seg', a: 1, b: 9, c: 5 },
  { day: 'ter', a: 2, b: 8, c: 6 },
  { day: 'qua', a: 3, b: 7, c: 4 },
  { day: 'qui', a: 4, b: 6, c: 3 },
];
const SERIES: ChartSeries<Key>[] = [
  { key: 'a', name: 'Revisão' },
  { key: 'b', name: 'Retrabalho' },
  { key: 'c', name: 'Novo' },
];
const COLUMNS: ChartFrameColumn<Row>[] = [
  { key: 'day', header: 'Dia', value: (d) => d.day },
  { key: 'a', header: 'Revisão', value: (d) => d.a },
  { key: 'b', header: 'Retrabalho', value: (d) => d.b },
  { key: 'c', header: 'Novo', value: (d) => d.c },
];
const TITLE = 'Tarefas por dia';

type FrameProps = Partial<Omit<ChartFrameProps<Row, Key>, 'children'>>;

function frame(props: FrameProps = {}) {
  return (
    <ChartFrame
      title={TITLE}
      description="Semana de 30/11 a 03/12"
      series={SERIES}
      data={DATA}
      columns={COLUMNS}
      {...props}
    >
      {({ hiddenKeys }) => (
        <BarChart
          aria-label={TITLE}
          data={props.data ?? DATA}
          series={props.series ?? SERIES}
          x={(d) => d.day}
          value={(d, k) => d[k]}
          layout="grouped"
          hiddenKeys={hiddenKeys}
        />
      )}
    </ChartFrame>
  );
}

const renderFrame = (props: FrameProps = {}) => render(frame(props));
const legend = (name = 'Legenda') => screen.getByRole('list', { name });
const legendButton = (name: string) => within(legend()).getByRole('button', { name });
const chart = () => screen.getByRole('group', { name: TITLE });
const marksOf = (key: string) => [...chart().querySelectorAll(`[data-series="${key}"]`)];
const fillOf = (el: Element) => (el as SVGElement).style.fill;

// Sem o escopo das classes no Vitest, o `pointer-events: none` da dica vaza para a raiz do quadro.
const setupUser = () => userEvent.setup({ pointerEventsCheck: PointerEventsCheckLevel.Never });

beforeEach(() => {
  mockResizeObserver(480);
});
afterEach(() => {
  restoreResizeObserver();
  vi.restoreAllMocks();
});

describe('ChartFrame', () => {
  it('has no axe violations in the chart and the table views', async () => {
    const user = setupUser();
    const { container } = renderFrame();
    expect(await axe(container)).toHaveNoViolations();
    await user.click(screen.getByRole('button', { name: 'Ver tabela' }));
    expect(await axe(container)).toHaveNoViolations();
  });

  it('shows the title and the description in the caption', () => {
    renderFrame();
    const figure = screen.getByRole('figure', { name: /Tarefas por dia/ });
    expect(figure).toHaveTextContent('Tarefas por dia');
    expect(figure).toHaveTextContent('Semana de 30/11 a 03/12');
  });

  it('keeps the series colors when a series is hidden and values are reordered', async () => {
    const user = setupUser();
    const { rerender } = renderFrame();
    await user.click(legendButton('Revisão'));
    rerender(frame({ data: SWAPPED }));
    expect(marksOf('a')).toHaveLength(0);
    expect(marksOf('b')).toHaveLength(4);
    expect(marksOf('c')).toHaveLength(4);
    marksOf('b').forEach((m) => {
      expect(fillOf(m)).toBe('var(--chart-2)');
    });
    marksOf('c').forEach((m) => {
      expect(fillOf(m)).toBe('var(--chart-3)');
    });
  });

  it('toggles a series with the mouse and the keyboard', async () => {
    const user = setupUser();
    renderFrame();
    const button = legendButton('Retrabalho');
    expect(button).toHaveAttribute('aria-pressed', 'true');
    await user.click(button);
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(marksOf('b')).toHaveLength(0);
    button.focus();
    await user.keyboard('{Enter}');
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(marksOf('b')).toHaveLength(4);
    await user.keyboard(' ');
    expect(button).toHaveAttribute('aria-pressed', 'false');
  });

  it('removes a hidden slice and its value from the donut total', async () => {
    const user = setupUser();
    type Pay = { k: 'pix' | 'card' | 'cash'; v: number };
    const categories: ChartSeries<Pay['k']>[] = [
      { key: 'pix', name: 'Pix' },
      { key: 'card', name: 'Cartão' },
      { key: 'cash', name: 'Dinheiro' },
    ];
    const data: Pay[] = [
      { k: 'pix', v: 1200 },
      { k: 'card', v: 300 },
      { k: 'cash', v: 500 },
    ];
    render(
      <ChartFrame
        title="Pagamentos"
        series={categories}
        data={data}
        columns={[
          { key: 'k', header: 'Forma', value: (d) => d.k },
          { key: 'v', header: 'Valor', value: (d) => d.v },
        ]}
      >
        {({ hiddenKeys }) => (
          <DonutChart
            aria-label="Pagamentos"
            data={data}
            categories={categories}
            category={(d) => d.k}
            value={(d) => d.v}
            hiddenKeys={hiddenKeys}
          />
        )}
      </ChartFrame>,
    );
    const donut = () => screen.getByRole('group', { name: 'Pagamentos' });
    expect(within(donut()).getByText('2.000')).toBeInTheDocument();
    await user.click(within(legend()).getByRole('button', { name: 'Cartão' }));
    expect(within(donut()).getByText('1.700')).toBeInTheDocument();
    expect(within(donut()).queryByText('2.000')).toBeNull();
    expect(donut().querySelector('[data-series="card"]')).toBeNull();
  });

  it('switches between the chart and the table', async () => {
    const user = setupUser();
    renderFrame();
    const toggle = screen.getByRole('button', { name: 'Ver tabela' });
    const controlled = toggle.getAttribute('aria-controls') ?? '';
    await user.click(toggle);
    const table = screen.getByRole('table', { name: TITLE });
    expect(document.getElementById(controlled)).toContainElement(table);
    const headers = within(table)
      .getAllByRole('columnheader')
      .map((h) => h.textContent);
    expect(headers).toEqual(['Dia', 'Revisão', 'Retrabalho', 'Novo']);
    const rows = within(table).getAllByRole('row');
    expect(rows).toHaveLength(5);
    const cells = within(rows[1] as HTMLElement)
      .getAllByRole('cell')
      .map((c) => c.textContent);
    expect(cells).toEqual(['seg', '12', '5', '8']);
    expect(screen.queryByRole('group', { name: TITLE })).toBeNull();
    const back = screen.getByRole('button', { name: 'Ver gráfico' });
    expect(back).toHaveAttribute('aria-controls', controlled);
    await user.click(back);
    expect(screen.queryByRole('table')).toBeNull();
    expect(chart()).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ver tabela' })).toBeInTheDocument();
  });

  it('formats table numbers with the column format', async () => {
    const user = setupUser();
    const columns: ChartFrameColumn<Row>[] = [
      { key: 'day', header: 'Dia', value: (d) => d.day },
      { key: 'a', header: 'Revisão', value: (d) => d.a, format: (v) => String(v) + ' h' },
      { key: 'b', header: 'Retrabalho', value: (d) => d.b },
    ];
    renderFrame({ columns, data: [{ day: 'seg', a: 12, b: 1234.5, c: 0 }] });
    await user.click(screen.getByRole('button', { name: 'Ver tabela' }));
    const table = screen.getByRole('table', { name: TITLE });
    expect(within(table).getByRole('cell', { name: '12 h' })).toBeInTheDocument();
    expect(within(table).getByRole('cell', { name: '1.234,5' })).toBeInTheDocument();
  });

  it('warns when a chart with two series is used outside a frame', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const alone = render(
      <BarChart
        aria-label="Avulso"
        data={DATA}
        series={SERIES.slice(0, 2)}
        x={(d) => d.day}
        value={(d, k) => d[k]}
      />,
    );
    expect(screen.queryByRole('list', { name: 'Legenda' })).toBeNull();
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('BarChart'));
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('ChartFrame'));
    alone.unmount();
    warn.mockClear();
    renderFrame();
    expect(warn).not.toHaveBeenCalled();
  });

  it('shows the empty state with the legend when every series is hidden', async () => {
    const user = setupUser();
    renderFrame();
    for (const name of ['Revisão', 'Retrabalho', 'Novo']) await user.click(legendButton(name));
    expect(screen.getByText('Sem dados para mostrar')).toBeInTheDocument();
    expect(screen.queryByRole('group', { name: TITLE })).toBeNull();
    const buttons = within(legend()).getAllByRole('button');
    expect(buttons).toHaveLength(3);
    buttons.forEach((b) => {
      expect(b).toHaveAttribute('aria-pressed', 'false');
    });
    await user.click(legendButton('Novo'));
    expect(marksOf('c')).toHaveLength(4);
    expect(marksOf('a')).toHaveLength(0);
    expect(marksOf('b')).toHaveLength(0);
  });

  it('shows the empty state when there is no data', () => {
    renderFrame({ data: [] });
    expect(screen.getByText('Sem dados para mostrar')).toBeInTheDocument();
    expect(screen.queryByRole('group')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Ver tabela' })).toBeNull();
  });

  it('has no legend with a single series', () => {
    renderFrame({ series: SERIES.slice(0, 1) });
    expect(screen.queryByRole('list', { name: 'Legenda' })).toBeNull();
    expect(screen.getByRole('figure', { name: /Tarefas por dia/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ver tabela' })).toBeInTheDocument();
  });

  it('works uncontrolled and reports changes', async () => {
    const user = setupUser();
    const spy = vi.fn();
    renderFrame({ onHiddenKeysChange: spy });
    await user.click(legendButton('Novo'));
    expect(spy).toHaveBeenCalledWith(['c']);
    expect(legendButton('Novo')).toHaveAttribute('aria-pressed', 'false');
  });

  it('follows the hidden keys of a controlled frame', async () => {
    const user = setupUser();
    const spy = vi.fn();
    const { rerender } = renderFrame({ hiddenKeys: ['a'], onHiddenKeysChange: spy });
    expect(legendButton('Revisão')).toHaveAttribute('aria-pressed', 'false');
    await user.click(legendButton('Retrabalho'));
    expect(spy).toHaveBeenCalledWith(['a', 'b']);
    expect(legendButton('Retrabalho')).toHaveAttribute('aria-pressed', 'true');
    rerender(frame({ hiddenKeys: ['a', 'b'], onHiddenKeysChange: spy }));
    expect(legendButton('Retrabalho')).toHaveAttribute('aria-pressed', 'false');
    expect(marksOf('b')).toHaveLength(0);
  });

  it('accepts other labels', async () => {
    const user = setupUser();
    renderFrame({
      labels: {
        showTable: 'Show table',
        showChart: 'Show chart',
        legend: 'Legend',
        empty: 'Nothing here',
      },
    });
    expect(screen.getByRole('button', { name: 'Show table' })).toBeInTheDocument();
    for (const name of ['Revisão', 'Retrabalho', 'Novo']) {
      await user.click(within(legend('Legend')).getByRole('button', { name }));
    }
    expect(screen.getByText('Nothing here')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Show table' }));
    expect(screen.getByRole('button', { name: 'Show chart' })).toBeInTheDocument();
  });

  it('passes className, style, data attributes and ref to the figure', () => {
    const ref = createRef<HTMLElement>();
    renderFrame({ className: 'extra', style: { maxWidth: 100 }, ref, ...{ 'data-testid': 'f' } });
    const figure = screen.getByTestId('f');
    expect(figure.tagName).toBe('FIGURE');
    expect(figure).toHaveClass('extra');
    expect(figure.style.maxWidth).toBe('100px');
    expect(ref.current).toBe(figure);
  });

  it('uses motion tokens and stops motion when reduced', () => {
    const declarations = [...css.matchAll(/(?:^|[\s;{])(transition|animation)\s*:\s*([^;]+);/g)];
    expect(declarations.length).toBeGreaterThan(0);
    declarations
      .map((m) => (m[2] ?? '').trim())
      .filter((v) => v !== 'none')
      .forEach((v) => {
        expect(v).toContain('var(--motion-');
        expect(v).not.toMatch(/\d+ms/);
      });
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)\s*\{[^@]*transition:\s*none/);
  });

  it('colors text only with text tokens', async () => {
    const user = setupUser();
    expect(css).not.toContain('--chart-');
    const colors = [...css.matchAll(/(?:^|[\s;{])color\s*:\s*([^;]+);/g)].map((m) =>
      (m[1] ?? '').trim(),
    );
    expect(colors.length).toBeGreaterThan(0);
    colors.forEach((c) => {
      expect(['var(--text)', 'var(--text-muted)']).toContain(c);
    });
    const { container } = renderFrame();
    const painted = () =>
      [...container.querySelectorAll<HTMLElement>('figcaption, th, td, text')].filter(
        (el) => el.style.color.includes('--chart-') || el.style.fill.includes('--chart-'),
      );
    expect(painted()).toHaveLength(0);
    await user.click(screen.getByRole('button', { name: 'Ver tabela' }));
    expect(container.querySelectorAll('th').length).toBeGreaterThan(0);
    expect(painted()).toHaveLength(0);
  });
});

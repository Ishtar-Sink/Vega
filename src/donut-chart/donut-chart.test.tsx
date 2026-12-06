import { createRef } from 'react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { mockResizeObserver, restoreResizeObserver } from '../test/chart';
import { DonutChart } from './donut-chart';

const categories = Array.from({ length: 9 }, (_, i) => ({
  key: 'c' + String(i + 1),
  name: 'Categoria ' + String(i + 1),
}));
const values = [40, 30, 20, 15, 10, 8, 5, 3, 2];
const data = categories.map((c, i) => ({ key: c.key, value: values[i] ?? 0 }));
const LABEL = 'Retrabalho por categoria';

type Row = (typeof data)[number];
const category = (d: Row) => d.key;
const value = (d: Row) => d.value;

let observer: ReturnType<typeof mockResizeObserver>;
beforeEach(() => {
  observer = mockResizeObserver(480);
});
afterEach(restoreResizeObserver);

function renderDonut(props: Partial<Parameters<typeof DonutChart<Row, string>>[0]> = {}) {
  return render(
    <DonutChart
      aria-label={LABEL}
      data={data}
      categories={categories}
      category={category}
      value={value}
      {...props}
    />,
  );
}

const slices = () => within(screen.getByRole('group', { name: LABEL })).getAllByRole('img');
const fillOf = (el: Element) => (el as SVGElement).style.fill;

describe('DonutChart', () => {
  it('has no axe violations', async () => {
    const { container } = renderDonut();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('draws six slices and Others with the sum of the rest', () => {
    renderDonut();
    const all = slices();
    expect(all).toHaveLength(7);
    expect(all[0]).toHaveAccessibleName(LABEL + ', Categoria 1: 40');
    expect(fillOf(all[0] as Element)).toBe('var(--chart-1)');
    expect(fillOf(all[5] as Element)).toBe('var(--chart-6)');
    expect(all[6]).toHaveAccessibleName(LABEL + ', Outros: 10');
    expect(all[6]).toHaveAttribute('data-series', '__others__');
    expect(fillOf(all[6] as Element)).toBe('var(--border-strong)');
  });

  it('shows the total in the center', () => {
    renderDonut();
    const total = screen.getByText('133');
    expect(total.tagName.toLowerCase()).toBe('text');
    expect(total.closest('svg')).not.toBeNull();
  });

  it('removes hidden slices from the ring and the total', () => {
    renderDonut({ hiddenKeys: ['c1'] });
    const all = slices();
    expect(all).toHaveLength(6);
    all.forEach((s) => {
      expect(s.getAttribute('aria-label')).not.toContain('Categoria 1:');
    });
    expect(fillOf(all[0] as Element)).toBe('var(--chart-2)');
    expect(screen.getByText('93')).toBeInTheDocument();
  });

  it('moves between slices with the arrow keys', async () => {
    const user = userEvent.setup();
    render(
      <>
        <DonutChart
          aria-label={LABEL}
          data={data}
          categories={categories}
          category={category}
          value={value}
        />
        <button type="button">Depois</button>
      </>,
    );
    const all = slices();
    expect(all.filter((s) => s.getAttribute('tabindex') === '0')).toHaveLength(1);
    await user.tab();
    expect(all[0]).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(all[1]).toHaveFocus();
    await user.keyboard('{ArrowLeft}');
    expect(all[0]).toHaveFocus();
    await user.keyboard('{End}');
    expect(all[6]).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(all[6]).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Depois' })).toHaveFocus();
  });

  it('opens the tooltip on focus and on hover', async () => {
    const user = userEvent.setup();
    const { container } = renderDonut();
    const all = slices();
    await user.tab();
    const tip = screen.getByRole('tooltip');
    expect(tip).toHaveTextContent('Categoria 1');
    expect(tip).toHaveTextContent('40');
    expect(container.querySelector('svg')).toHaveAttribute('aria-describedby', tip.id);
    // O `.root` da dica tem `pointer-events: none` e, sem escopo de CSS no Vitest, vaza para a
    // raiz do gráfico; o hover do user-event recusaria o alvo, então o teste ignora essa checagem.
    const hover = userEvent.setup({ pointerEventsCheck: 0 });
    await hover.hover(all[1] as Element);
    expect(screen.getByRole('tooltip')).toHaveTextContent('Categoria 2');
    expect(screen.getByRole('tooltip')).toHaveTextContent('30');
    await hover.unhover(all[1] as Element);
    fireEvent.blur(all[0] as Element);
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('draws a tiny slice with the minimum angle and shows it in the tooltip', async () => {
    const user = userEvent.setup({ pointerEventsCheck: 0 });
    render(
      <DonutChart
        aria-label="Revisões"
        data={[
          { key: 'a', value: 1000 },
          { key: 'b', value: 5 },
        ]}
        categories={[
          { key: 'a', name: 'Aprovadas' },
          { key: 'b', name: 'Recusadas' },
        ]}
        category={category}
        value={value}
      />,
    );
    const all = within(screen.getByRole('group', { name: 'Revisões' })).getAllByRole('img');
    expect(all).toHaveLength(2);
    expect(all[1]?.getAttribute('d')).toBeTruthy();
    expect(all[1]).toHaveAccessibleName('Revisões, Recusadas: 5');
    await user.hover(all[1] as Element);
    expect(screen.getByRole('tooltip')).toHaveTextContent('Recusadas');
    expect(screen.getByRole('tooltip')).toHaveTextContent('5');
  });

  it('accepts labels and formatValue', () => {
    renderDonut({ labels: { others: 'Demais' }, formatValue: (v) => String(v) + ' un' });
    expect(slices()[6]).toHaveAccessibleName(LABEL + ', Demais: 10 un');
    expect(screen.getByText('133 un')).toBeInTheDocument();
  });

  it('follows the container width', () => {
    const { container } = renderDonut();
    expect(container.querySelector('svg')).toHaveAttribute('width', '480');
    observer.resize(320);
    expect(container.querySelector('svg')).toHaveAttribute('width', '320');
    observer.resize(0);
    expect(container.querySelector('svg')).toBeNull();
  });

  it('warns outside a ChartFrame', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    renderDonut();
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('DonutChart: com duas ou mais séries'),
    );
    expect(screen.queryByRole('list')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
    warn.mockRestore();
  });

  it('never paints text with a series color', () => {
    const { container } = renderDonut();
    container.querySelectorAll('text').forEach((text) => {
      expect(text.getAttribute('style') ?? '').not.toContain('--chart-');
      expect(text.getAttribute('fill') ?? '').not.toContain('--chart-');
    });
    const css = readFileSync(join(import.meta.dirname, 'donut-chart.module.css'), 'utf8');
    expect(css).toMatch(/\.total\s*\{[^}]*fill:\s*var\(--text\)/);
  });

  it('animates only with motion tokens and stops with reduced motion', () => {
    const css = readFileSync(join(import.meta.dirname, 'donut-chart.module.css'), 'utf8');
    const declarations = css.match(/(transition|animation):[^;]+;/g) ?? [];
    expect(declarations.length).toBeGreaterThan(0);
    declarations
      .filter((d) => !/none/.test(d))
      .forEach((d) => {
        expect(d).toContain('var(--motion-');
        expect(d).not.toMatch(/\d+m?s\b/);
      });
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\)\s*\{[^}]*\{[^}]*transition:\s*none/,
    );
  });

  it('passes className, style, data attributes and ref to the root', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <DonutChart
        aria-label={LABEL}
        data={data}
        categories={categories}
        category={category}
        value={value}
        className="extra"
        style={{ marginTop: 4 }}
        data-testid="raiz"
        ref={ref}
      />,
    );
    const root = screen.getByTestId('raiz');
    expect(root).toHaveClass('extra');
    expect(root).toHaveStyle({ marginTop: '4px' });
    expect(ref.current).toBe(root);
  });
});

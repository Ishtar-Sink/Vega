import { createRef } from 'react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { CHART_MARGIN } from '../chart-core/chart-core.constants';
import { mockResizeObserver, restoreResizeObserver } from '../test/chart';
import { Heatmap } from './heatmap';

const rows = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const columns = Array.from({ length: 24 }, (_, h) => String(h).padStart(2, '0'));
const data = rows.flatMap((r, i) => columns.map((c, j) => ({ r, c, v: i * 24 + j })));
const LABEL = 'Execuções por hora';

type Item = (typeof data)[number];
const props = {
  rows,
  columns,
  row: (d: Item) => d.r,
  column: (d: Item) => d.c,
  value: (d: Item) => d.v,
  'aria-label': LABEL,
};

const cells = () => within(screen.getByRole('group', { name: LABEL })).getAllByRole('img');
const named = (name: string) => screen.getByRole('img', { name });
const css = readFileSync(join(import.meta.dirname, 'heatmap.module.css'), 'utf8');

let resize: ReturnType<typeof mockResizeObserver>;
beforeEach(() => {
  resize = mockResizeObserver(480);
});
afterEach(restoreResizeObserver);

describe('Heatmap', () => {
  it('has no axe violations', async () => {
    const { container } = render(<Heatmap data={data} {...props} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('draws one cell per row and column with growing intensity', () => {
    render(<Heatmap data={data} {...props} />);
    const list = cells();
    expect(list).toHaveLength(168);
    expect(named('Dom, 00: 0')).toHaveAttribute('data-intensity', '0');
    expect(named('Sáb, 23: 167')).toHaveAttribute('data-intensity', '100');
    const ordered = [...list].sort((a, b) => {
      const key = (el: Element) =>
        Number(el.getAttribute('data-row')) * 24 + Number(el.getAttribute('data-column'));
      return key(a) - key(b);
    });
    const values = ordered.map((el) => Number(el.getAttribute('data-intensity')));
    values.forEach((v, i) => {
      if (i > 0) expect(v).toBeGreaterThanOrEqual(values[i - 1] ?? 0);
    });
    for (const el of list) {
      const intensity = el.getAttribute('data-intensity') ?? '';
      expect((el as unknown as SVGElement).style.getPropertyValue('--intensity')).toBe(
        intensity + '%',
      );
    }
  });

  it('paints the cells with a scale of chart-1 over surface-muted', () => {
    const block = /\.cell\s*\{([^}]*)\}/.exec(css)?.[1] ?? '';
    expect(block).toContain(
      'fill: color-mix(in oklab, var(--chart-1) var(--intensity), var(--surface-muted))',
    );
  });

  it('shows zero when every value is zero', async () => {
    const user = userEvent.setup();
    render(<Heatmap data={data.map((d) => ({ ...d, v: 0 }))} {...props} />);
    const list = cells();
    expect(list).toHaveLength(168);
    for (const el of list) expect(el).toHaveAttribute('data-intensity', '0');
    await user.tab();
    expect(named('Dom, 00: 0')).toHaveFocus();
    expect(screen.getByRole('tooltip')).toHaveTextContent('0');
  });

  it('moves on the grid with the arrow keys', async () => {
    const user = userEvent.setup();
    render(
      <>
        <Heatmap data={data} {...props} />
        <button type="button">Depois</button>
      </>,
    );
    await user.tab();
    expect(named('Dom, 00: 0')).toHaveFocus();
    expect(cells().filter((el) => el.getAttribute('tabindex') === '0')).toHaveLength(1);
    await user.keyboard('{ArrowRight}');
    expect(named('Dom, 01: 1')).toHaveFocus();
    await user.keyboard('{ArrowDown}');
    expect(named('Seg, 01: 25')).toHaveFocus();
    await user.keyboard('{End}');
    expect(named('Seg, 23: 47')).toHaveFocus();
    await user.keyboard('{Home}');
    expect(named('Seg, 00: 24')).toHaveFocus();
    await user.keyboard('{ArrowUp}');
    expect(named('Dom, 00: 0')).toHaveFocus();
    await user.keyboard('{ArrowUp}');
    expect(named('Dom, 00: 0')).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Depois' })).toHaveFocus();
  });

  it('opens the tooltip on focus and on hover', async () => {
    const user = userEvent.setup();
    render(<Heatmap data={data} {...props} />);
    await user.tab();
    const tip = screen.getByRole('tooltip');
    expect(tip).toHaveTextContent('Dom, 00');
    expect(tip).toHaveTextContent('0');
    expect(screen.getByRole('group', { name: LABEL })).toHaveAttribute('aria-describedby', tip.id);
    await user.keyboard('{ArrowRight}');
    fireEvent.blur(named('Dom, 01: 1'));
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    fireEvent.mouseEnter(named('Ter, 05: 53'));
    expect(screen.getByRole('tooltip')).toHaveTextContent('Ter, 05');
    expect(screen.getByRole('tooltip')).toHaveTextContent('53');
    fireEvent.mouseLeave(named('Ter, 05: 53'));
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('accepts formatValue', () => {
    render(<Heatmap data={data} {...props} formatValue={(v) => String(v) + ' exec.'} />);
    expect(named('Dom, 01: 1 exec.')).toBeInTheDocument();
  });

  it('follows the container width', () => {
    const { container } = render(<Heatmap data={data} {...props} />);
    const svg = () => container.querySelector('svg');
    expect(svg()).toHaveAttribute('width', '480');
    expect(svg()).toHaveAttribute(
      'height',
      String(7 * 20 + CHART_MARGIN.top + CHART_MARGIN.bottom),
    );
    resize.resize(320);
    expect(svg()).toHaveAttribute('width', '320');
    resize.resize(0);
    expect(svg()).toBeNull();
  });

  it('never paints text with a series color', () => {
    const { container } = render(<Heatmap data={data} {...props} />);
    const texts = [...container.querySelectorAll('text')];
    expect(texts.length).toBeGreaterThan(0);
    for (const text of texts) {
      expect(text.getAttribute('style') ?? '').not.toContain('--chart-');
      expect(text.getAttribute('fill') ?? '').not.toContain('--chart-');
    }
  });

  it('animates only with motion tokens and stops with reduced motion', () => {
    const declarations = (css.match(/(?:transition|animation):[^;]*;/g) ?? []).filter(
      (d) => !/:\s*none;/.test(d),
    );
    expect(declarations.length).toBeGreaterThan(0);
    for (const declaration of declarations) {
      expect(declaration).toContain('var(--motion-');
      expect(declaration).not.toMatch(/\d\s*m?s\b/);
    }
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\)\s*\{[^}]*\{[^}]*transition:\s*none/,
    );
  });

  it('passes className, style, data attributes and ref to the root', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Heatmap
        data={data}
        {...props}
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

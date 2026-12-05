import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRef, useState } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import type { ChartLabels, ChartSeries } from '../chart-core/chart-core.types';
import { ChartLegend } from './chart-legend';

const css = readFileSync(join(import.meta.dirname, 'chart-legend.module.css'), 'utf8');

const SERIES: ChartSeries[] = [
  { key: 'leitura', name: 'Leitura' },
  { key: 'escrita', name: 'Escrita' },
  { key: 'revisao', name: 'Revisão' },
];

const MANY: ChartSeries[] = Array.from({ length: 10 }, (_, i) => ({
  key: `s${String(i + 1)}`,
  name: `Série ${String(i + 1)}`,
}));

function Harness({
  series = SERIES,
  labels,
}: {
  series?: ChartSeries[];
  labels?: Partial<ChartLabels>;
}) {
  const [hidden, setHidden] = useState<readonly string[]>([]);
  return (
    <ChartLegend
      series={series}
      labels={labels}
      hiddenKeys={hidden}
      onToggle={(keys) => {
        setHidden((h) =>
          keys.every((k) => h.includes(k)) ? h.filter((k) => !keys.includes(k)) : [...h, ...keys],
        );
      }}
    />
  );
}

const swatchOf = (button: HTMLElement) => button.querySelector<HTMLElement>('[data-swatch]');

describe('ChartLegend', () => {
  it('has no axe violations', async () => {
    const user = userEvent.setup();
    const { container } = render(<Harness />);
    await user.click(screen.getByRole('button', { name: 'Revisão' }));
    expect(await axe(container)).toHaveNoViolations();
  });

  it('lists every series with its color and name', () => {
    render(<Harness />);
    const list = screen.getByRole('list', { name: 'Legenda' });
    const buttons = within(list).getAllByRole('button');
    expect(buttons.map((b) => b.textContent)).toEqual(['Leitura', 'Escrita', 'Revisão']);
    ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)'].forEach((color, i) => {
      const button = buttons[i];
      expect(button && swatchOf(button)?.style.getPropertyValue('--swatch')).toBe(color);
    });
  });

  it('toggles a series on click and announces it with aria-pressed', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    screen.getAllByRole('button').forEach((b) => {
      expect(b).toHaveAttribute('aria-pressed', 'true');
    });
    const escrita = screen.getByRole('button', { name: 'Escrita' });
    await user.click(escrita);
    expect(escrita).toHaveAttribute('aria-pressed', 'false');
    await user.click(escrita);
    expect(escrita).toHaveAttribute('aria-pressed', 'true');
  });

  it('toggles a series with the keyboard', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await user.tab();
    const leitura = screen.getByRole('button', { name: 'Leitura' });
    expect(leitura).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(leitura).toHaveAttribute('aria-pressed', 'false');
    await user.tab();
    const escrita = screen.getByRole('button', { name: 'Escrita' });
    expect(escrita).toHaveFocus();
    await user.keyboard(' ');
    expect(escrita).toHaveAttribute('aria-pressed', 'false');
    await user.keyboard(' ');
    expect(escrita).toHaveAttribute('aria-pressed', 'true');
  });

  it('keeps the other colors when a series is hidden', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await user.click(screen.getByRole('button', { name: 'Leitura' }));
    const colors = ['Escrita', 'Revisão'].map((name) =>
      swatchOf(screen.getByRole('button', { name }))?.style.getPropertyValue('--swatch'),
    );
    expect(colors).toEqual(['var(--chart-2)', 'var(--chart-3)']);
  });

  it('calls onToggle with the keys of the item', async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    render(<ChartLegend series={SERIES} hiddenKeys={[]} onToggle={onToggle} />);
    await user.click(screen.getByRole('button', { name: 'Escrita' }));
    expect(onToggle).toHaveBeenCalledWith(['escrita']);
  });

  it('groups the overflow in Outros and toggles all of its keys', async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    const { rerender } = render(<ChartLegend series={MANY} hiddenKeys={[]} onToggle={onToggle} />);
    expect(screen.getAllByRole('button')).toHaveLength(9);
    const others = screen.getByRole('button', { name: 'Outros' });
    expect(swatchOf(others)?.style.getPropertyValue('--swatch')).toBe('var(--border-strong)');
    await user.click(others);
    expect(onToggle).toHaveBeenCalledWith(['s9', 's10']);
    rerender(<ChartLegend series={MANY} hiddenKeys={['s9', 's10']} onToggle={onToggle} />);
    expect(screen.getByRole('button', { name: 'Outros' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('respects a fixed color slot', () => {
    const series = [
      { key: 'a', name: 'A' },
      { key: 'b', name: 'B', colorSlot: 1 as const },
    ];
    render(<ChartLegend series={series} hiddenKeys={[]} onToggle={() => undefined} />);
    expect(
      swatchOf(screen.getByRole('button', { name: 'A' }))?.style.getPropertyValue('--swatch'),
    ).toBe('var(--chart-2)');
    expect(
      swatchOf(screen.getByRole('button', { name: 'B' }))?.style.getPropertyValue('--swatch'),
    ).toBe('var(--chart-1)');
  });

  it('accepts other labels', () => {
    render(
      <ChartLegend
        series={MANY}
        hiddenKeys={[]}
        onToggle={() => undefined}
        labels={{ legend: 'Legend', others: 'Others' }}
      />,
    );
    expect(screen.getByRole('list', { name: 'Legend' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Others' })).toBeInTheDocument();
  });

  it('shows a hidden series with a hollow swatch and muted text', () => {
    expect(css).toMatch(/\[aria-pressed='false'\]\s*\{[^}]*color:\s*var\(--text-muted\)/);
    expect(css).toMatch(/\[aria-pressed='false'\]\s*\.swatch\s*\{[^}]*background:\s*none/);
  });

  it('shows the focus ring', () => {
    expect(css).toMatch(/\.item:focus-visible\s*\{[^}]*outline:[^;]*var\(--primary\)/);
  });

  it('passes className, style, data attributes and ref to the list', () => {
    const ref = createRef<HTMLUListElement>();
    render(
      <ChartLegend
        ref={ref}
        className="extra"
        style={{ marginTop: '4px' }}
        data-testid="legenda"
        series={SERIES}
        hiddenKeys={[]}
        onToggle={() => undefined}
      />,
    );
    const list = screen.getByTestId('legenda');
    expect(list).toBe(ref.current);
    expect(list.tagName).toBe('UL');
    expect(list).toHaveClass('extra');
    expect(list).toHaveStyle({ marginTop: '4px' });
  });

  it('animates only with motion tokens and stops with reduced motion', () => {
    const outside = css.replace(/@media[^{]*\{[\s\S]*\}\s*$/, '');
    const transitions = outside.match(/transition:[^;]*;/g) ?? [];
    expect(transitions.length).toBeGreaterThan(0);
    transitions.forEach((t) => {
      expect(t).toContain('var(--motion-');
    });
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\)\s*\{[^}]*\{[^}]*transition:\s*none/,
    );
  });

  it('colors text only with text tokens', () => {
    expect(css).not.toContain('--chart-');
    const colors = css.match(/(?<![-\w])color:[^;]*;/g) ?? [];
    colors.forEach((c) => {
      expect(c).toMatch(/var\(--text(-muted)?\)/);
    });
    render(<Harness />);
    screen.getAllByRole('button').forEach((b) => {
      expect(b.getAttribute('style')).toBeNull();
    });
  });
});

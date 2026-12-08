import { createRef } from 'react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { StatCard } from './stat-card';

const css = readFileSync(join(import.meta.dirname, 'stat-card.module.css'), 'utf8');

function block(selector: string): string {
  const match = new RegExp(`\\${selector}\\s*\\{([^}]*)\\}`).exec(css);
  return match?.[1] ?? '';
}

describe('StatCard', () => {
  it('has no axe violations', async () => {
    const { container } = render(
      <StatCard label="Sessões" value={1234} delta={12} trend={[3, 5, 8]} />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('shows the label and the formatted value', () => {
    render(<StatCard label="Sessões" value={1234} />);
    expect(screen.getByText('Sessões')).toBeInTheDocument();
    expect(screen.getByText('1.234')).toBeInTheDocument();
  });

  it('shows an increase with an icon and the direction text', () => {
    const { container } = render(<StatCard label="Sessões" value={1234} delta={12} />);
    expect(screen.getByText('Alta 12')).toBeInTheDocument();
    const icon = container.querySelector('[data-direction="increase"] svg.lucide-trending-up');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
  });

  it('shows a decrease with an icon and the direction text', () => {
    const { container } = render(<StatCard label="Sessões" value={1234} delta={-3} />);
    expect(screen.getByText('Queda 3')).toBeInTheDocument();
    expect(
      container.querySelector('[data-direction="decrease"] svg.lucide-trending-down'),
    ).not.toBeNull();
  });

  it('shows no change with an icon and the direction text', () => {
    const { container } = render(<StatCard label="Sessões" value={1234} delta={0} />);
    expect(screen.getByText('Estável')).toBeInTheDocument();
    expect(container.querySelector('[data-direction="noChange"] svg.lucide-minus')).not.toBeNull();
  });

  it('hides the variation without delta', () => {
    const { container } = render(<StatCard label="Sessões" value={1234} />);
    expect(container.querySelector('[data-direction]')).toBeNull();
  });

  it('formats the delta with formatDelta or formatValue', () => {
    const { rerender } = render(
      <StatCard
        label="Sessões"
        value={1234}
        delta={12.5}
        formatDelta={(v) => new Intl.NumberFormat('pt-BR').format(v) + '%'}
      />,
    );
    expect(screen.getByText('Alta 12,5%')).toBeInTheDocument();
    rerender(
      <StatCard label="Sessões" value={3} delta={-1} formatValue={(v) => String(v) + ' h'} />,
    );
    expect(screen.getByText('3 h')).toBeInTheDocument();
    expect(screen.getByText('Queda 1 h')).toBeInTheDocument();
  });

  it('accepts other labels', () => {
    const { rerender } = render(
      <StatCard
        label="Sessões"
        value={1}
        delta={12}
        labels={{ increase: 'Up', noChange: 'Flat' }}
      />,
    );
    expect(screen.getByText('Up 12')).toBeInTheDocument();
    rerender(
      <StatCard
        label="Sessões"
        value={1}
        delta={0}
        labels={{ increase: 'Up', noChange: 'Flat' }}
      />,
    );
    expect(screen.getByText('Flat')).toBeInTheDocument();
  });

  it('shows the sparkline of the trend', () => {
    const { rerender } = render(<StatCard label="Sessões" value={1234} trend={[3, 5, 8]} />);
    expect(screen.getByRole('img', { name: 'Sessões: Alta, último valor 8' })).toBeInTheDocument();
    rerender(<StatCard label="Sessões" value={1234} />);
    expect(screen.queryByRole('img')).toBeNull();
  });

  it('has no tab stop', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <StatCard label="Sessões" value={1234} delta={12} trend={[3, 5, 8]} />,
    );
    expect(container.querySelector('[tabindex]')).toBeNull();
    await user.tab();
    expect(document.body).toHaveFocus();
  });

  it('never relies on status colors', () => {
    for (const token of ['--success', '--danger', '--warning', '--info']) {
      expect(css).not.toContain(token);
    }
    expect(block('.delta')).toContain('color: var(--text-muted)');
  });

  it('passes className, style, data attributes and ref to the root', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <StatCard
        ref={ref}
        label="Sessões"
        value={1}
        className="extra"
        style={{ marginTop: '4px' }}
        data-testid="cartao"
      />,
    );
    const root = screen.getByTestId('cartao');
    expect(root.tagName).toBe('DIV');
    expect(root).toHaveClass('extra');
    expect(root).toHaveStyle({ marginTop: '4px' });
    expect(ref.current).toBe(root);
  });

  it('has no motion', () => {
    expect(css).not.toContain('transition');
    expect(css).not.toContain('animation');
  });

  it('colors text only with text tokens', () => {
    expect(css).not.toContain('--chart-');
    const colors = [...css.matchAll(/(?<![-\w])color:\s*([^;]*);/g)].map((m) => m[1]);
    expect(colors.length).toBeGreaterThan(0);
    for (const color of colors) expect(['var(--text)', 'var(--text-muted)']).toContain(color);
  });

  it('highlights the card with the primary tone', () => {
    render(<StatCard label="Sessões" value={1234} highlight data-testid="cartao" />);
    expect(screen.getByTestId('cartao').className).toMatch(/highlight/);
    expect(block('.highlight')).toContain('background: var(--primary-soft)');
    expect(block('.highlight')).toContain('border-color: var(--primary)');
  });

  it('keeps the default design without highlight', () => {
    render(<StatCard label="Sessões" value={1234} data-testid="cartao" />);
    expect(screen.getByTestId('cartao').className).not.toMatch(/highlight/);
  });

  it('has no axe violations when highlighted', async () => {
    const { container } = render(
      <StatCard label="Sessões" value={1234} delta={12} trend={[3, 5, 8]} highlight />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('uses no literal color, size or duration in the styles', () => {
    expect(css).not.toContain('rgb(');
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|\d+(\.\d+)?px|\d+ms/i);
  });
});

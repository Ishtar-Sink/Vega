import { createRef } from 'react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { Sparkline } from './sparkline';

const css = readFileSync(join(import.meta.dirname, 'sparkline.module.css'), 'utf8');

function block(selector: string): string {
  const match = new RegExp(`\\${selector}\\s*\\{([^}]*)\\}`).exec(css);
  return match?.[1] ?? '';
}

describe('Sparkline', () => {
  it('has no axe violations', async () => {
    const { container } = render(<Sparkline label="Sessões" data={[3, 5, 8]} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('names the trend and the last value', () => {
    render(<Sparkline label="Sessões" data={[3, 5, 8]} />);
    expect(screen.getByRole('img', { name: 'Sessões: Alta, último valor 8' })).toBeInTheDocument();
  });

  it('names a decrease and no change', () => {
    const { rerender } = render(<Sparkline label="Sessões" data={[8, 5, 3]} />);
    expect(screen.getByRole('img', { name: 'Sessões: Queda, último valor 3' })).toBeInTheDocument();
    rerender(<Sparkline label="Sessões" data={[4, 9, 4]} />);
    expect(
      screen.getByRole('img', { name: 'Sessões: Estável, último valor 4' }),
    ).toBeInTheDocument();
  });

  it('formats the last value with formatValue', () => {
    const { rerender } = render(<Sparkline label="Sessões" data={[1000, 1234.5]} />);
    expect(screen.getByRole('img', { name: /último valor 1\.234,5$/ })).toBeInTheDocument();
    rerender(
      <Sparkline label="Sessões" data={[1000, 1234.5]} formatValue={(v) => String(v) + ' ms'} />,
    );
    expect(screen.getByRole('img', { name: /último valor 1234\.5 ms$/ })).toBeInTheDocument();
  });

  it('accepts other labels', () => {
    render(<Sparkline label="Sessões" data={[3, 5, 8]} labels={{ increase: 'Up' }} />);
    expect(screen.getByRole('img', { name: 'Sessões: Up, último valor 8' })).toBeInTheDocument();
  });

  it('lets the product name the chart', () => {
    render(<Sparkline label="Sessões" data={[3, 5, 8]} aria-label="Sessions trending up" />);
    expect(screen.getByRole('img', { name: 'Sessions trending up' })).toBeInTheDocument();
  });

  it('draws the line with the series color', () => {
    const { container, rerender } = render(<Sparkline label="Sessões" data={[3, 5, 8]} />);
    expect(container.querySelector('path[data-line]')).toHaveStyle({ stroke: 'var(--chart-1)' });
    expect(container.querySelector('[data-last]')).toHaveStyle({ stroke: 'var(--chart-1)' });
    rerender(<Sparkline label="Sessões" data={[3, 5, 8]} colorSlot={3} />);
    expect(container.querySelector('path[data-line]')).toHaveStyle({ stroke: 'var(--chart-3)' });
    expect(container.querySelector('[data-last]')).toHaveStyle({ stroke: 'var(--chart-3)' });
  });

  it('marks the last point', () => {
    const { container } = render(<Sparkline label="Sessões" data={[3, 5, 8]} />);
    expect(container.querySelector('[data-last]')).toHaveAttribute('d', 'M100,2h0');
  });

  it('draws without axes or text', () => {
    const { container } = render(<Sparkline label="Sessões" data={[3, 5, 8]} />);
    expect(container.querySelector('text')).toBeNull();
    expect(container.querySelector('line')).toBeNull();
    expect(container.querySelector('g[aria-hidden]')).toBeNull();
  });

  it('stretches to the container width', () => {
    const { container } = render(<Sparkline label="Sessões" data={[3, 5, 8]} />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('viewBox', '0 0 100 24');
    expect(svg).toHaveAttribute('preserveAspectRatio', 'none');
    expect(block('.root')).toContain('width: 100%');
  });

  it('has no tab stop', async () => {
    const user = userEvent.setup();
    const { container } = render(<Sparkline label="Sessões" data={[3, 5, 8]} />);
    expect(container.querySelector('[tabindex]')).toBeNull();
    await user.tab();
    expect(document.body).toHaveFocus();
  });

  it('renders nothing without data', () => {
    const { container } = render(<Sparkline label="Sessões" data={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('passes className, style, data attributes and ref to the svg', () => {
    const ref = createRef<SVGSVGElement>();
    render(
      <Sparkline
        ref={ref}
        label="Sessões"
        data={[3, 5, 8]}
        className="extra"
        style={{ marginTop: '4px' }}
        data-testid="tendencia"
      />,
    );
    const svg = screen.getByTestId('tendencia');
    expect(svg).toHaveClass('extra');
    expect(svg).toHaveStyle({ marginTop: '4px' });
    expect(svg).toHaveAttribute('role', 'img');
    expect(ref.current).toBe(svg);
  });

  it('has no motion', () => {
    expect(css).not.toContain('transition');
    expect(css).not.toContain('animation');
  });

  it('uses token measures and no series color in the stylesheet', () => {
    expect(css).not.toContain('--chart-');
    const widths = css.match(/stroke-width:[^;]*;/g) ?? [];
    expect(widths.length).toBeGreaterThan(0);
    for (const width of widths) expect(width).toContain('var(--space)');
  });
});

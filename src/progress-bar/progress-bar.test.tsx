import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { contrastRatio } from '../theme/contrast';
import { dark, light } from '../theme/tokens';
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { ProgressBar } from './progress-bar';

describe('ProgressBar', () => {
  it('has no axe violations', async () => {
    const { container } = render(<ProgressBar label="Meta" value={40} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('exposes aria-valuenow, min and max', () => {
    render(<ProgressBar label="Meta" value={40} />);
    const bar = screen.getByRole('progressbar', { name: 'Meta' });
    expect(bar).toHaveAttribute('aria-valuenow', '40');
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
  });

  it('clamps the value to 100', () => {
    render(<ProgressBar label="Meta" value={150} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
  });

  it('clamps negative values to 0', () => {
    render(<ProgressBar label="Meta" value={-5} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
  });

  it('uses another max', () => {
    render(<ProgressBar label="Meta" value={3} max={4} />);
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveAttribute('aria-valuemax', '4');
    expect(bar.firstElementChild).toHaveStyle({ width: '75%' });
  });

  it('treats a zero max as empty', () => {
    render(<ProgressBar label="Meta" value={3} max={0} />);
    expect(screen.getByRole('progressbar').firstElementChild).toHaveStyle({ width: '0%' });
  });

  it('keeps the progressbar role even when another one is passed', () => {
    render(<ProgressBar label="Meta" value={40} role="status" />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('passes className, style and data attributes to the root', () => {
    render(
      <ProgressBar
        label="Meta"
        value={40}
        className="extra"
        style={{ marginTop: '4px' }}
        data-testid="raiz"
      />,
    );
    const root = screen.getByTestId('raiz');
    expect(root).toHaveClass('extra');
    expect(root).toHaveStyle({ marginTop: '4px' });
    expect(root).toHaveAttribute('role', 'progressbar');
  });
});

// Regressão: com `surfaceMuted`, o trilho vazio da barra sumia no tema escuro.
describe('ProgressBar track visibility', () => {
  it('paints the track with surface-hover, more visible than surface-muted on bg in both themes', () => {
    const css = readFileSync(join(import.meta.dirname, 'progress-bar.module.css'), 'utf8');
    const root = /\.root\s*\{([^}]*)\}/.exec(css)?.[1] ?? '';
    expect(root).toMatch(/background:\s*var\(--surface-hover\)/);
    for (const theme of [light, dark]) {
      expect(contrastRatio(theme.surfaceHover, theme.bg)).toBeGreaterThan(
        contrastRatio(theme.surfaceMuted, theme.bg),
      );
    }
  });
});

describe('ProgressBar valueText and indeterminate', () => {
  const css = () => readFileSync(join(import.meta.dirname, 'progress-bar.module.css'), 'utf8');

  it('shows valueText as visible text and aria-valuetext', () => {
    render(<ProgressBar label="Lição" value={4} max={9} valueText="4 de 9" />);
    expect(screen.getByRole('progressbar', { name: 'Lição' })).toHaveAttribute(
      'aria-valuetext',
      '4 de 9',
    );
    expect(screen.getByText('4 de 9')).toHaveAttribute('aria-hidden', 'true');
  });

  it('keeps className, style and data attributes on the progressbar with valueText', () => {
    render(
      <ProgressBar label="Lição" value={4} valueText="4" className="extra" data-testid="raiz" />,
    );
    const root = screen.getByTestId('raiz');
    expect(root).toHaveAttribute('role', 'progressbar');
    expect(root).toHaveClass('extra');
  });

  it('omits aria-valuenow when indeterminate', () => {
    render(<ProgressBar label="Importação" value={0} indeterminate />);
    const bar = screen.getByRole('progressbar', { name: 'Importação' });
    expect(bar).not.toHaveAttribute('aria-valuenow');
    expect(bar).toHaveAttribute('aria-busy', 'true');
  });

  it('ignores the value when indeterminate', () => {
    render(<ProgressBar label="Importação" value={70} indeterminate />);
    const bar = screen.getByRole('progressbar');
    expect(bar).not.toHaveAttribute('aria-valuenow');
    expect(bar.firstElementChild).not.toHaveStyle({ width: '70%' });
  });

  it('animates the indeterminate fill with motion tokens', () => {
    const block = /\.indeterminate \.fill\s*\{([^}]*)\}/.exec(css())?.[1] ?? '';
    expect(block).toMatch(/animation:[^;]*var\(--motion-slow\)/);
  });

  it('stops the indeterminate animation with reduced motion', () => {
    expect(css()).toMatch(
      /@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.indeterminate \.fill\s*\{[^}]*animation:\s*none/,
    );
  });
});

describe('ProgressBar tone and size', () => {
  const styleText = readFileSync(join(import.meta.dirname, 'progress-bar.module.css'), 'utf8');

  it('paints the fill with the success token', () => {
    render(<ProgressBar label="Tarefas" value={3} max={5} tone="success" />);
    expect(screen.getByRole('progressbar').className).toMatch(/success/);
    const block = /\.success \.fill\s*\{([^}]*)\}/.exec(styleText);
    expect(block?.[1]).toContain('background: var(--success)');
  });

  it('draws a thin bar with the value text on the same line when compact', () => {
    render(<ProgressBar label="Tarefas" value={3} max={5} size="compact" valueText="3/5" />);
    const bar = screen.getByRole('progressbar');
    expect(bar.className).toMatch(/compact/);
    expect(bar).toHaveAttribute('aria-valuetext', '3/5');
    expect(bar.parentElement?.className).toMatch(/inline/);
    expect(screen.getByText('3/5')).toBeInTheDocument();
    expect(/\.compact\s*\{([^}]*)\}/.exec(styleText)?.[1]).toContain('height: var(--space)');
    const inline = /\.inline\s*\{([^}]*)\}/.exec(styleText)?.[1];
    expect(inline).toContain('flex-direction: row');
    expect(inline).toContain('align-items: center');
  });

  it('shows an empty compact bar without dividing by zero', () => {
    render(<ProgressBar label="Tarefas" value={0} max={0} size="compact" valueText="0/0" />);
    const bar = screen.getByRole('progressbar');
    expect((bar.firstElementChild as HTMLElement).style.width).toBe('0%');
    expect(bar).toHaveAttribute('aria-valuemax', '0');
    expect(screen.getByText('0/0')).toBeInTheDocument();
  });

  it('keeps the primary tone and the default size by default', () => {
    render(<ProgressBar label="Tarefas" value={3} max={5} valueText="3/5" />);
    const bar = screen.getByRole('progressbar');
    expect(bar.className).not.toMatch(/success|compact/);
    expect(bar.parentElement?.className).not.toMatch(/inline/);
  });

  it('has no axe violations as a compact success bar', async () => {
    const { container } = render(
      <ProgressBar
        label="Tarefas"
        value={5}
        max={5}
        size="compact"
        tone="success"
        valueText="5/5"
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('uses no literal color, size or duration in the styles', () => {
    expect(styleText).not.toContain('rgb(');
    expect(styleText).not.toMatch(/#[0-9a-f]{3,8}\b|\d+(\.\d+)?px|\d+ms/i);
  });
});

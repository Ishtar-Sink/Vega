import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen, within } from '@testing-library/react';
import { createRef } from 'react';
import { axe } from 'vitest-axe';
import { BoardColumn, type BoardColumnTone } from './board-column';

const css = readFileSync(join(import.meta.dirname, 'board-column.module.css'), 'utf8');
const TONES: BoardColumnTone[] = [
  'primary',
  'accent',
  'success',
  'warning',
  'danger',
  'info',
  'neutral',
];

const dot = (region: HTMLElement) => region.querySelector('header [aria-hidden="true"]');

describe('BoardColumn', () => {
  it('has no axe violations', async () => {
    const { container } = render(
      <BoardColumn title="Em execução" count={2}>
        <p>Cartão A</p>
        <p>Cartão B</p>
      </BoardColumn>,
    );
    expect(await axe(container)).toHaveNoViolations();
    const empty = render(<BoardColumn title="Em execução" count={0} />);
    expect(await axe(empty.container)).toHaveNoViolations();
  });

  it('shows the title, the count and the cards', () => {
    render(
      <BoardColumn title="Em execução" count={2}>
        <p>Cartão A</p>
        <p>Cartão B</p>
      </BoardColumn>,
    );
    const region = screen.getByRole('region', { name: 'Em execução' });
    const text = region.textContent;
    expect(within(region).getByText('2')).toBeInTheDocument();
    expect(text.indexOf('2')).toBeLessThan(text.indexOf('Cartão A'));
    expect(text.indexOf('Cartão A')).toBeLessThan(text.indexOf('Cartão B'));
    expect(within(region).queryByText('Nenhuma')).not.toBeInTheDocument();
  });

  it('shows the empty text without cards', () => {
    const { rerender } = render(<BoardColumn title="Em execução" />);
    expect(within(screen.getByRole('region')).getByText('Nenhuma')).toBeInTheDocument();
    rerender(
      <BoardColumn title="Em execução">
        {null}
        {false}
      </BoardColumn>,
    );
    expect(within(screen.getByRole('region')).getByText('Nenhuma')).toBeInTheDocument();
    rerender(<BoardColumn title="Em execução" labels={{ empty: 'Nada aqui' }} />);
    expect(within(screen.getByRole('region')).getByText('Nada aqui')).toBeInTheDocument();
  });

  it('hides the count without count and shows zero', () => {
    const { rerender } = render(<BoardColumn title="Em execução" />);
    const header = () =>
      screen.getByRole('region', { name: 'Em execução' }).querySelector('header');
    expect(header()?.textContent).toBe('Em execução');
    rerender(<BoardColumn title="Em execução" count={0} />);
    expect(header()?.textContent).toBe('Em execução0');
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('uses the neutral dot without tone', () => {
    const { rerender } = render(<BoardColumn title="Em execução" />);
    let region = screen.getByRole('region', { name: 'Em execução' });
    expect(dot(region)?.className).toMatch(/neutral/);
    rerender(<BoardColumn title="Em execução" tone="success" />);
    region = screen.getByRole('region', { name: 'Em execução' });
    expect(dot(region)?.className).toMatch(/success/);
  });

  it('maps each tone to its color', async () => {
    for (const tone of TONES.filter((t) => t !== 'neutral')) {
      expect(css).toMatch(
        new RegExp('\\.' + tone + '\\s*\\{[^}]*background:\\s*var\\(--' + tone + '\\)'),
      );
    }
    expect(css).toMatch(/\.neutral\s*\{[^}]*background:\s*var\(--text-faint\)/);
    for (const tone of TONES) {
      const { container, unmount } = render(<BoardColumn title="Coluna" tone={tone} />);
      expect(await axe(container)).toHaveNoViolations();
      unmount();
    }
  });

  it('passes className, style, data attributes and ref to the section', () => {
    const ref = createRef<HTMLElement>();
    render(
      <BoardColumn
        ref={ref}
        title="Coluna"
        className="extra"
        style={{ marginTop: '4px' }}
        data-testid="coluna"
      />,
    );
    const root = screen.getByTestId('coluna');
    expect(root.tagName).toBe('SECTION');
    expect(root).toHaveClass('extra');
    expect(root.className).toMatch(/root/);
    expect(root.style.marginTop).toBe('4px');
    expect(ref.current).toBe(root);
  });

  it('keeps the stylesheet free of literal colors, pixels and durations', () => {
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|\d+(\.\d+)?px|\d+ms/i);
    expect(css).not.toMatch(/rgb\(/);
  });
});

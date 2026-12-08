import { readFileSync } from 'node:fs';
import { createRef } from 'react';
import { join } from 'node:path';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { CountStrip } from './count-strip';

const css = readFileSync(join(import.meta.dirname, 'count-strip.module.css'), 'utf8');

const items = (onSelect = vi.fn()) => [
  { id: 'run', label: 'Em execução', count: 3, onSelect },
  { id: 'blocked', label: 'Bloqueadas', count: 0 },
];

describe('CountStrip', () => {
  it('has no axe violations', async () => {
    const { container } = render(<CountStrip label="Contagem do quadro" items={items()} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('names the strip as a group', () => {
    render(<CountStrip label="Contagem do quadro" items={items()} />);
    const group = screen.getByRole('group', { name: 'Contagem do quadro' });
    expect(within(group).getAllByRole('listitem')).toHaveLength(2);
  });

  it('shows each label with its count, including zero', () => {
    render(<CountStrip label="Contagem do quadro" items={items()} />);
    const [first, second] = screen.getAllByRole('listitem');
    expect(first).toHaveTextContent('Em execução 3');
    expect(second).toHaveTextContent('Bloqueadas 0');
  });

  it('calls onSelect when a clickable item is clicked', async () => {
    const onSelect = vi.fn();
    const user = userEvent.setup();
    render(<CountStrip label="Contagem do quadro" items={items(onSelect)} />);
    await user.click(screen.getByRole('button', { name: 'Em execução 3' }));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it('activates a clickable item with Enter and Space', async () => {
    const onSelect = vi.fn();
    const user = userEvent.setup();
    render(<CountStrip label="Contagem do quadro" items={items(onSelect)} />);
    await user.tab();
    expect(screen.getByRole('button', { name: 'Em execução 3' })).toHaveFocus();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onSelect).toHaveBeenCalledTimes(2);
  });

  it('renders an item without onSelect as text, not a button', () => {
    render(<CountStrip label="Contagem do quadro" items={items()} />);
    expect(screen.getAllByRole('button')).toHaveLength(1);
    expect(screen.queryByRole('button', { name: /Bloqueadas/ })).toBeNull();
  });

  it('formats the count in pt-BR', () => {
    render(<CountStrip label="Contagem" items={[{ id: 'a', label: 'Concluídas', count: 1200 }]} />);
    expect(screen.getByText('1.200')).toBeInTheDocument();
  });

  it('passes className, style, data attributes and ref to the root', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <CountStrip
        ref={ref}
        label="Contagem"
        items={items()}
        className="extra"
        style={{ marginTop: '4px' }}
        data-testid="raiz"
      />,
    );
    const root = screen.getByTestId('raiz');
    expect(root.tagName).toBe('DIV');
    expect(root).toHaveClass('extra');
    expect(root.style.marginTop).toBe('4px');
    expect(ref.current).toBe(root);
  });

  it('shows hover and a visible focus ring on clickable items', () => {
    expect(css).toMatch(/\.button:hover\s*\{/);
    expect(css).toMatch(/\.button:focus-visible\s*\{[^}]*outline:/);
  });

  it('keeps the stylesheet free of literal colors, pixels and durations', () => {
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|\d+(\.\d+)?px|\d+ms/i);
    expect(css).not.toMatch(/rgb\(/);
  });
});

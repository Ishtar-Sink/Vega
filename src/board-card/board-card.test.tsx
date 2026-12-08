import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRef } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { describe, expect, it } from 'vitest';
import { BoardCard } from './board-card';

const css = readFileSync(join(import.meta.dirname, 'board-card.module.css'), 'utf8');

const FULL = {
  eyebrow: 'TASK-02',
  meta: 'onda 1',
  title: 'Recibo',
  facts: ['padrao', 'desenvolvedor'],
} as const;

describe('BoardCard', () => {
  it('has no axe violations', async () => {
    const { container } = render(
      <>
        <BoardCard {...FULL} href="/tarefas/2" />
        <BoardCard title="Sem link" />
      </>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('renders a link with the eyebrow, the title and the facts', () => {
    render(<BoardCard {...FULL} href="/tarefas/2" />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/tarefas/2');
    expect(link).toHaveTextContent('TASK-02');
    expect(link).toHaveTextContent('onda 1');
    expect(link).toHaveTextContent('Recibo');
    const items = within(link).getAllByRole('listitem');
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent('padrao');
    expect(items[1]).toHaveTextContent('desenvolvedor');
  });

  it('makes the whole card a single link', () => {
    render(<BoardCard {...FULL} href="/tarefas/2" />);
    expect(screen.getAllByRole('link')).toHaveLength(1);
    expect(screen.getByText('Recibo').closest('a')).toBe(screen.getByRole('link'));
  });

  it('renders without a link when href is absent', () => {
    render(<BoardCard {...FULL} />);
    expect(screen.queryByRole('link')).toBeNull();
    expect(screen.getByText('Recibo')).toBeInTheDocument();
  });

  it('omits the top line and the facts when they are not given', () => {
    render(<BoardCard title="Só título" data-testid="c" />);
    expect(screen.queryByRole('list')).toBeNull();
    expect(screen.getByTestId('c').querySelectorAll('p')).toHaveLength(1);
  });

  it('reaches the link with Tab', async () => {
    const user = userEvent.setup();
    render(<BoardCard {...FULL} href="/tarefas/2" />);
    await user.tab();
    expect(screen.getByRole('link')).toHaveFocus();
  });

  it('passes className, style, data attributes and ref to the root', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <BoardCard
        title="X"
        ref={ref}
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

  it('highlights the border on hover and shows a visible focus ring', () => {
    expect(css).toMatch(/\.root:has\(\.link:hover\)\s*\{[^}]*border-color:\s*var\(--primary\)/);
    expect(css).toMatch(/\.link:focus-visible\s*\{[^}]*outline:/);
  });

  it('animates only with motion tokens and stops with reduced motion', () => {
    const transitions = (css.match(/transition:[^;]+;/g) ?? []).filter(
      (t) => !/transition:\s*none/.test(t),
    );
    expect(transitions.length).toBeGreaterThan(0);
    for (const t of transitions) {
      expect(t).toContain('var(--motion-');
      expect(t).not.toMatch(/\d+m?s\b/);
    }
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.root\s*\{[^}]*transition:\s*none/,
    );
  });

  it('keeps the stylesheet free of literal colors, pixels and durations', () => {
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|\d+(\.\d+)?px|\d+ms/i);
    expect(css).not.toMatch(/rgb\(/);
  });
});

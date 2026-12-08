import { readFileSync } from 'node:fs';
import { createRef } from 'react';
import { join } from 'node:path';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { PagerNav } from './pager-nav';

const css = readFileSync(join(import.meta.dirname, 'pager-nav.module.css'), 'utf8');

const PREV = { label: 'TASK-01', href: '/tarefas/1' };
const NEXT = { label: 'TASK-03', href: '/tarefas/3' };

describe('PagerNav', () => {
  it('has no axe violations', async () => {
    const { container } = render(<PagerNav previous={PREV} next={NEXT} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('shows only the next link when there is no previous', () => {
    render(<PagerNav next={NEXT} />);
    expect(screen.getByRole('navigation', { name: 'Anterior e próximo' })).toBeInTheDocument();
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAccessibleName('Próximo TASK-03');
    expect(links[0]).toHaveAttribute('href', '/tarefas/3');
    expect(links[0]).toHaveAttribute('rel', 'next');
    expect(screen.queryByText('Anterior')).toBeNull();
  });

  it('shows only the previous link when there is no next', () => {
    render(<PagerNav previous={PREV} />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAccessibleName('Anterior TASK-01');
    expect(links[0]).toHaveAttribute('href', '/tarefas/1');
    expect(links[0]).toHaveAttribute('rel', 'prev');
    expect(screen.queryByText('Próximo')).toBeNull();
  });

  it('renders nothing without previous and next', () => {
    const { container } = render(<PagerNav />);
    expect(container).toBeEmptyDOMElement();
  });

  it('puts previous before next', () => {
    render(<PagerNav previous={PREV} next={NEXT} />);
    const links = screen.getAllByRole('link');
    expect(links[0]).toHaveAttribute('rel', 'prev');
    expect(links[1]).toHaveAttribute('rel', 'next');
  });

  it('uses the labels passed in place of the default texts', () => {
    render(
      <PagerNav
        previous={PREV}
        next={NEXT}
        labels={{
          navigation: 'Tarefas da onda',
          previous: 'Tarefa anterior',
          next: 'Próxima tarefa',
        }}
      />,
    );
    expect(screen.getByRole('navigation', { name: 'Tarefas da onda' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Tarefa anterior TASK-01' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Próxima tarefa TASK-03' })).toBeInTheDocument();
  });

  it('moves between the links with Tab', async () => {
    const user = userEvent.setup();
    render(<PagerNav previous={PREV} next={NEXT} />);
    await user.tab();
    expect(screen.getByRole('link', { name: 'Anterior TASK-01' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('link', { name: 'Próximo TASK-03' })).toHaveFocus();
  });

  it('hides the chevrons from assistive technology', () => {
    const { container } = render(<PagerNav previous={PREV} next={NEXT} />);
    const svgs = container.querySelectorAll('svg');
    expect(svgs).toHaveLength(2);
    svgs.forEach((svg) => expect(svg).toHaveAttribute('aria-hidden', 'true'));
  });

  it('passes className, style, data attributes and ref to the nav', () => {
    const ref = createRef<HTMLElement>();
    render(
      <PagerNav
        ref={ref}
        className="extra"
        style={{ marginTop: '4px' }}
        data-testid="raiz"
        next={NEXT}
      />,
    );
    const root = screen.getByTestId('raiz');
    expect(root.tagName).toBe('NAV');
    expect(root).toHaveClass('extra');
    expect(root.style.marginTop).toBe('4px');
    expect(ref.current).toBe(root);
  });

  it('keeps a 44px target with hover and a visible focus ring', () => {
    expect(css).toMatch(/\.link\s*\{[^}]*min-height:\s*calc\(var\(--space\)\s*\*\s*11\)/);
    expect(css).toMatch(/\.link:hover\s*\{/);
    expect(css).toMatch(/\.link:focus-visible\s*\{[^}]*outline:/);
  });

  it('keeps the stylesheet free of literal colors, pixels and durations', () => {
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|\d+(\.\d+)?px|\d+ms/i);
    expect(css).not.toMatch(/rgb\(/);
  });
});

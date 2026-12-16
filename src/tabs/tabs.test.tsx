import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { Tabs } from './tabs';

const tabs = [
  { id: 'a', label: 'Resumo', panel: <p>Painel A</p> },
  { id: 'b', label: 'Detalhes', panel: <p>Painel B</p> },
  { id: 'c', label: 'Histórico', panel: <p>Painel C</p> },
];

const css = readFileSync(join(import.meta.dirname, 'tabs.module.css'), 'utf8');

const counted = [
  { id: 'a', label: 'Resumo', panel: <p>Painel A</p> },
  { id: 'b', label: 'Abertas', count: 3, panel: <p>Painel B</p> },
  { id: 'c', label: 'Fechadas', count: 0, panel: <p>Painel C</p> },
];

describe('Tabs', () => {
  it('has no axe violations', async () => {
    const { container } = render(<Tabs label="Seções" tabs={tabs} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('moves focus with arrow keys', async () => {
    const user = userEvent.setup();
    render(<Tabs label="Seções" tabs={tabs} />);
    await user.tab();
    expect(screen.getByRole('tab', { name: 'Resumo' })).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Detalhes' })).toHaveFocus();
    await user.keyboard('{End}');
    expect(screen.getByRole('tab', { name: 'Histórico' })).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Resumo' })).toHaveFocus();
  });

  it('activates the tab on Enter', async () => {
    const user = userEvent.setup();
    render(<Tabs label="Seções" tabs={tabs} />);
    await user.tab();
    await user.keyboard('{ArrowRight}{Enter}');
    expect(screen.getByRole('tab', { name: 'Detalhes' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Painel B');
  });

  it('moves back with ArrowLeft and Home', async () => {
    const user = userEvent.setup();
    render(<Tabs label="Seções" tabs={tabs} />);
    await user.tab();
    await user.keyboard('{ArrowLeft}');
    expect(screen.getByRole('tab', { name: 'Histórico' })).toHaveFocus();
    await user.keyboard('{Home}');
    expect(screen.getByRole('tab', { name: 'Resumo' })).toHaveFocus();
  });

  it('calls onChange and respects the controlled value', async () => {
    const onChange = vi.fn();
    render(<Tabs label="Seções" tabs={tabs} value="b" onChange={onChange} />);
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Painel B');
    await userEvent.click(screen.getByRole('tab', { name: 'Histórico' }));
    expect(onChange).toHaveBeenCalledWith('c');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Painel B');
  });

  it('passes className, style and data attributes to the root', () => {
    render(
      <Tabs
        label="Seções"
        tabs={tabs}
        className="extra"
        style={{ marginTop: '4px' }}
        data-testid="raiz"
      />,
    );
    const root = screen.getByTestId('raiz');
    expect(root).toContainElement(screen.getByRole('tablist'));
    expect(root).toHaveClass('extra');
    expect(root).toHaveStyle({ marginTop: '4px' });
  });
  it('renders pill tabs with the count next to the label', () => {
    render(<Tabs label="Filtros" tabs={counted} variant="pill" />);
    expect(screen.getByRole('tab', { name: 'Abertas 3' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Fechadas 0' })).toBeInTheDocument();
    const plain = screen.getByRole('tab', { name: 'Resumo' });
    expect(plain.querySelector('[class*="count"]')).toBeNull();
    screen.getAllByRole('tab').forEach((tab) => {
      expect(tab.className).toMatch(/pill/);
    });
    expect(screen.getByRole('tablist').className).toMatch(/pillList/);
  });

  it('moves focus with arrow keys in the pill variant', async () => {
    const user = userEvent.setup();
    render(<Tabs label="Filtros" tabs={counted} variant="pill" />);
    await user.tab();
    expect(screen.getByRole('tab', { name: 'Resumo' })).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Abertas 3' })).toHaveFocus();
    await user.keyboard('{End}');
    expect(screen.getByRole('tab', { name: 'Fechadas 0' })).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Resumo' })).toHaveFocus();
    await user.keyboard('{ArrowRight}{Enter}');
    expect(screen.getByRole('tab', { name: 'Abertas 3' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Painel B');
  });

  it('keeps the underline layout by default', () => {
    const { container } = render(<Tabs label="Seções" tabs={tabs} />);
    screen.getAllByRole('tab').forEach((tab) => {
      expect(tab.className).not.toMatch(/pill/);
    });
    expect(screen.getByRole('tablist').className).not.toMatch(/pillList/);
    expect(container.querySelector('[class*="count"]')).toBeNull();
  });

  it('has no axe violations in the pill variant with counts', async () => {
    const { container } = render(<Tabs label="Filtros" tabs={counted} variant="pill" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('styles with tokens only', () => {
    expect(css).not.toContain('rgb(');
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|\d+(\.\d+)?px|\d+ms/i);
    expect(css).toMatch(/\.pillList\s*\{/);
    expect(css).toMatch(/\.pill\s*\{/);
    expect(css).toMatch(/\.count\s*\{/);
  });

  it('animates the pill tabs only with motion tokens and stops with reduced motion', () => {
    const transitions = css.match(/transition:[^;]+;/g) ?? [];
    expect(transitions.length).toBeGreaterThan(0);
    transitions.forEach((declaration) => {
      const cleaned = declaration
        .replace(/transition:/, '')
        .replace(/var\(--motion-[a-z-]+\)/g, '')
        .replace(/[\s,;]|none/g, '')
        .replace(/color|background|border-color/g, '');
      expect(cleaned).toBe('');
    });
    expect(css).toMatch(/\.pill\s*\{[^}]*transition:[^;]*var\(--motion-fast\)/);
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.tab\s*\{[^}]*transition:\s*none/,
    );
  });

  it('a pílula tem 36 px de altura mínima', () => {
    const pill = /\.pill\s*\{([^}]*)\}/.exec(css)?.[1] ?? '';
    expect(pill).toContain('display: inline-flex;');
    expect(pill).toContain('align-items: center;');
    expect(pill).toContain('min-height: calc(var(--space) * 9);');
    expect(pill).toContain('padding: 0 var(--s3);');
  });

  it('a contagem alinha números', () => {
    expect(css).toMatch(/\.count\s*\{[^}]*font-variant-numeric:\s*tabular-nums;/);
  });
});

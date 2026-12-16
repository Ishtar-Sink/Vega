import { readFileSync } from 'node:fs';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MultiSelect } from './multi-select';
import { axe } from 'vitest-axe';

const css = readFileSync('src/multi-select/multi-select.module.css', 'utf8');

const OPTIONS = [
  { value: 'a', label: 'Alfa' },
  { value: 'b', label: 'Beta' },
  { value: 'c', label: 'Gama' },
];
const SHORTCUTS = [
  { label: 'Ativas', values: ['a'] },
  { label: 'Todas', values: ['a', 'b', 'c'] },
];

function Harness({ onChange = () => undefined }: { onChange?: (values: string[]) => void }) {
  const [selected, setSelected] = useState(['a']);
  const change = (values: string[]) => {
    setSelected(values);
    onChange(values);
  };
  return (
    <MultiSelect
      label="Etapas"
      options={OPTIONS}
      selected={selected}
      onChange={change}
      summary={`${String(selected.length)} de 3`}
      shortcuts={SHORTCUTS}
    />
  );
}

afterEach(cleanup);

describe('MultiSelect', () => {
  it('abre e fecha pelo gatilho, com o resumo no nome', () => {
    render(<Harness />);
    const trigger = screen.getByRole('button', { name: 'Etapas: 1 de 3' });
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(screen.queryByRole('group', { name: 'Etapas' })).toBeNull();
    fireEvent.click(trigger);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    const menu = within(screen.getByRole('group', { name: 'Etapas' }));
    expect(menu.getAllByRole('checkbox')).toHaveLength(3);
    expect(menu.getAllByRole('button').map((button) => button.textContent)).toEqual([
      'Ativas',
      'Todas',
    ]);
    fireEvent.click(trigger);
    expect(screen.queryByRole('group', { name: 'Etapas' })).toBeNull();
  });

  it('marca e desmarca pelo clique e pelo teclado', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Harness onChange={onChange} />);
    await user.click(screen.getByRole('button', { name: /^Etapas/ }));
    const alfa = screen.getByRole<HTMLInputElement>('checkbox', { name: 'Alfa' });
    const beta = screen.getByRole<HTMLInputElement>('checkbox', { name: 'Beta' });
    expect(alfa.checked).toBe(true);
    expect(beta.checked).toBe(false);
    await user.click(beta);
    expect(onChange).toHaveBeenLastCalledWith(['a', 'b']);
    await user.click(alfa);
    expect(onChange).toHaveBeenLastCalledWith(['b']);
    screen.getByRole('checkbox', { name: 'Gama' }).focus();
    await user.keyboard('{Enter}');
    expect(onChange).toHaveBeenLastCalledWith(['b', 'c']);
  });

  it('chama o atalho com os valores dele', () => {
    const onChange = vi.fn();
    render(<Harness onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: /^Etapas/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Todas' }));
    expect(onChange).toHaveBeenLastCalledWith(['a', 'b', 'c']);
    expect(screen.getByRole('button', { name: 'Etapas: 3 de 3' })).toBeTruthy();
  });

  it('fecha com Esc devolvendo o foco ao gatilho e fecha com o clique fora', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    const trigger = screen.getByRole('button', { name: /^Etapas/ });
    await user.click(trigger);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('group', { name: 'Etapas' })).toBeNull();
    expect(document.activeElement).toBe(trigger);
    await user.click(trigger);
    await user.click(document.body);
    expect(screen.queryByRole('group', { name: 'Etapas' })).toBeNull();
  });

  it('move o foco com as setas, de atalho em atalho e de caixa em caixa, e fecha com Tab', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await user.click(screen.getByRole('button', { name: /^Etapas/ }));
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Ativas' }));
    await user.keyboard('{ArrowDown}');
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Todas' }));
    await user.keyboard('{ArrowDown}');
    expect(document.activeElement).toBe(screen.getByRole('checkbox', { name: 'Alfa' }));
    await user.keyboard('{ArrowUp}');
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Todas' }));
    await user.tab();
    expect(screen.queryByRole('group', { name: 'Etapas' })).toBeNull();
  });

  it('o teclado abre, marca com espaço e fecha com Esc', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Harness onChange={onChange} />);
    const trigger = screen.getByRole('button', { name: /^Etapas/ });
    await user.tab();
    expect(document.activeElement).toBe(trigger);
    await user.keyboard('{Enter}');
    await user.keyboard('{ArrowUp}');
    expect(document.activeElement).toBe(screen.getByRole('checkbox', { name: 'Gama' }));
    await user.keyboard(' ');
    expect(onChange).toHaveBeenCalledExactlyOnceWith(['a', 'c']);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('group', { name: 'Etapas' })).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('passa className, ref e atributos para a raiz', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <MultiSelect
        label="Etapas"
        options={OPTIONS}
        selected={[]}
        onChange={() => undefined}
        summary="Nenhuma"
        ref={ref}
        className="extra"
        data-testid="filtro"
      />,
    );
    const root = screen.getByTestId('filtro');
    expect(ref.current).toBe(root);
    expect(root.className).toContain('extra');
    expect(root.className).toContain('root');
  });

  it('a lista usa a camada dos menus', () => {
    expect(css).toMatch(/\.menu\s*\{[^}]*z-index: var\(--z-dropdown\)/);
  });

  it('o peso da fonte vem do token', () => {
    expect(css).toContain('font-weight: var(--font-weight-semibold)');
  });

  it('não tem violação de acessibilidade com a lista aberta', async () => {
    const { container } = render(
      <main>
        <Harness />
      </main>,
    );
    fireEvent.click(screen.getByRole('button', { name: /^Etapas/ }));
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('perto da borda direita, a lista é puxada para dentro da janela', async () => {
    const user = userEvent.setup();
    vi.spyOn(document.documentElement, 'clientWidth', 'get').mockReturnValue(400);
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({
      left: 240,
      right: 600,
      width: 360,
    } as DOMRect);
    render(<Harness />);
    await user.click(screen.getByRole('button', { name: /^Etapas/ }));
    const list = screen.getByRole('group', { name: 'Etapas' });
    expect(list.style.getPropertyValue('--shift-x')).toBe('-208px');
    expect(css).toMatch(/\.menu\s*\{[^}]*translate: var\(--shift-x/);
    vi.restoreAllMocks();
  });
});

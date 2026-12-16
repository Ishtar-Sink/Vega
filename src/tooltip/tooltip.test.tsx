import { readFileSync } from 'node:fs';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Tooltip } from './tooltip';

const css = readFileSync('src/tooltip/tooltip.module.css', 'utf8');

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function setup(props: Record<string, unknown> = {}) {
  return render(
    <>
      <Tooltip content="Copiar o ID" {...props}>
        <button type="button">Copiar</button>
      </Tooltip>
      <button type="button">Outro</button>
    </>,
  );
}

describe('Tooltip', () => {
  it('fechada não mostra a dica', () => {
    setup();
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('abre ao passar o mouse e liga ao botão', async () => {
    const user = userEvent.setup();
    setup();
    const button = screen.getByRole('button', { name: 'Copiar' });
    await user.hover(button);
    const tip = screen.getByRole('tooltip');
    expect(tip.textContent).toBe('Copiar o ID');
    expect(button.getAttribute('aria-describedby')).toBe(tip.id);
  });

  it('fecha ao tirar o mouse', async () => {
    const user = userEvent.setup();
    setup();
    const button = screen.getByRole('button', { name: 'Copiar' });
    await user.hover(button);
    await user.unhover(button);
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('abre pelo teclado e fecha ao sair do foco', async () => {
    const user = userEvent.setup();
    setup();
    await user.tab();
    expect(screen.getByRole('tooltip').textContent).toBe('Copiar o ID');
    await user.tab();
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('Esc fecha a dica sem tirar o foco', async () => {
    const user = userEvent.setup();
    setup();
    await user.tab();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('tooltip')).toBeNull();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Copiar' }));
  });

  it('aceita o ponteiro por cima', async () => {
    const user = userEvent.setup();
    setup();
    const button = screen.getByRole('button', { name: 'Copiar' });
    await user.hover(button);
    const tip = screen.getByRole('tooltip');
    fireEvent.mouseOut(button, { relatedTarget: tip });
    fireEvent.mouseOver(tip, { relatedTarget: button });
    expect(screen.getByRole('tooltip')).toBe(tip);
  });

  it('não some sozinha', () => {
    vi.useFakeTimers();
    setup();
    fireEvent.mouseEnter(
      screen.getByRole('button', { name: 'Copiar' }).parentElement as HTMLElement,
    );
    vi.advanceTimersByTime(60000);
    expect(screen.getByRole('tooltip')).toBeTruthy();
  });

  it('sem dica aberta, aria-describedby não é colocado', () => {
    setup();
    expect(
      screen.getByRole('button', { name: 'Copiar' }).getAttribute('aria-describedby'),
    ).toBeNull();
  });

  it('repassa className e atributos', () => {
    setup({ className: 'extra', 'data-testid': 'envoltorio' });
    const wrapper = screen.getByTestId('envoltorio');
    expect(wrapper.className).toContain('extra');
  });

  it('repassa os eventos da raiz sem perder o comportamento da dica', async () => {
    const user = userEvent.setup();
    const onFocus = vi.fn();
    const onKeyDown = vi.fn();
    setup({ onFocus, onKeyDown });
    await user.tab();
    expect(onFocus).toHaveBeenCalledOnce();
    await user.keyboard('{Escape}');
    expect(onKeyDown).toHaveBeenCalledOnce();
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('soma a dica ao aria-describedby que o elemento já tem', async () => {
    const user = userEvent.setup();
    render(
      <Tooltip content="Copiar o ID">
        <button type="button" aria-describedby="ajuda">
          Copiar
        </button>
      </Tooltip>,
    );
    await user.tab();
    expect(screen.getByRole('button').getAttribute('aria-describedby')).toBe(
      `ajuda ${screen.getByRole('tooltip').id}`,
    );
  });

  it('não tem violações de axe', async () => {
    const user = userEvent.setup();
    const { container } = setup();
    await user.tab();
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('perto da borda, a dica é puxada para dentro da janela', async () => {
    const user = userEvent.setup();
    vi.spyOn(document.documentElement, 'clientWidth', 'get').mockReturnValue(400);
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({
      left: -40,
      right: 160,
      width: 200,
    } as DOMRect);
    render(
      <Tooltip content="Uma dica comprida">
        <button type="button">Salvar</button>
      </Tooltip>,
    );
    await user.tab();
    expect(screen.getByRole('tooltip').style.getPropertyValue('--shift-x')).toBe('48px');
    expect(css).toMatch(/\.tip\s*\{[^}]*translate: var\(--shift-x/);
    vi.restoreAllMocks();
  });
});

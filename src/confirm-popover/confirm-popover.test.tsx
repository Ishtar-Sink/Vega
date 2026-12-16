import { readFileSync } from 'node:fs';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import type { KeyboardEvent } from 'react';
import styles from './confirm-popover.module.css';
import { ConfirmPopover, type ConfirmPopoverProps } from './confirm-popover';

const popoverCss = readFileSync('src/confirm-popover/confirm-popover.module.css', 'utf8');

afterEach(cleanup);

const parentKeyDown = vi.fn<(event: KeyboardEvent) => void>();
const onConfirm = vi.fn();
const onCancel = vi.fn();

function Harness(props: Partial<ConfirmPopoverProps>) {
  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- só observa se a tecla sobe
    <div onKeyDown={parentKeyDown}>
      <ConfirmPopover
        open
        title="Recusar o pedido"
        description="O motivo aparece para quem enviou o pedido."
        fieldLabel="Motivo da recusa"
        placeholder="O que está errado ou falta"
        confirmLabel="Recusar"
        onConfirm={onConfirm}
        onCancel={onCancel}
        {...props}
      />
    </div>
  );
}

function field() {
  return screen.getByRole('textbox', { name: 'Motivo da recusa' });
}

afterEach(() => {
  parentKeyDown.mockClear();
  onConfirm.mockClear();
  onCancel.mockClear();
});

describe('ConfirmPopover', () => {
  it('não renderiza fechado', () => {
    render(<Harness open={false} />);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('abre com o título, a explicação e o foco no campo', () => {
    render(<Harness />);
    const dialog = screen.getByRole('dialog', { name: 'Recusar o pedido' });
    const describedBy = dialog.getAttribute('aria-describedby') ?? '';
    expect(document.getElementById(describedBy)?.textContent).toBe(
      'O motivo aparece para quem enviou o pedido.',
    );
    expect(document.activeElement).toBe(field());
  });

  it('confirma com o texto sem espaços nas pontas', () => {
    render(<Harness />);
    fireEvent.input(field(), { target: { value: '  falta o total  ' } });
    fireEvent.click(screen.getByRole('button', { name: 'Recusar' }));
    expect(onConfirm).toHaveBeenCalledWith('falta o total');
  });

  it('aceita confirmar vazio quando o texto é opcional', () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'Recusar' }));
    expect(onConfirm).toHaveBeenCalledWith('');
  });

  it('recusa confirmar vazio quando o texto é obrigatório', () => {
    render(<Harness required />);
    fireEvent.click(screen.getByRole('button', { name: 'Recusar' }));
    expect(onConfirm).not.toHaveBeenCalled();
    expect(field().getAttribute('aria-invalid')).toBe('true');
    expect(screen.getByRole('alert').textContent).toBe('Obrigatório');
    expect(document.activeElement).toBe(field());
    fireEvent.input(field(), { target: { value: 'x' } });
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('cancela pelo botão e pelo Esc sem fechar o que está atrás', () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'Cancelar' }));
    fireEvent.keyDown(field(), { key: 'Escape' });
    expect(onCancel).toHaveBeenCalledTimes(2);
    expect(parentKeyDown).not.toHaveBeenCalled();
  });

  it('mostra o erro e o botão ocupado', () => {
    render(<Harness error="O arquivo mudou." loading />);
    expect(screen.getByRole('alert').textContent).toBe('O arquivo mudou.');
    expect(screen.getByRole('button', { name: 'Recusar' }).getAttribute('aria-busy')).toBe('true');
  });

  it('pinta o confirmar no tom de recusa', () => {
    render(<Harness tone="danger" />);
    expect(
      screen.getByRole('button', { name: 'Recusar' }).classList.contains(styles.danger as string),
    ).toBe(true);
  });

  it('limpa o campo ao abrir de novo', () => {
    const { rerender } = render(<Harness />);
    fireEvent.input(field(), { target: { value: 'algo' } });
    rerender(<Harness open={false} />);
    rerender(<Harness open />);
    expect(screen.getByRole<HTMLTextAreaElement>('textbox').value).toBe('');
  });

  it('passa className e atributos para a raiz', () => {
    render(<Harness className="extra" data-testid="caixa" />);
    const root = screen.getByTestId('caixa');
    expect(root.className).toContain('extra');
    expect(root.getAttribute('role')).toBe('dialog');
  });

  it('Ctrl+Enter e ⌘+Enter confirmam com as dicas ligadas e o Enter sozinho não', async () => {
    const user = userEvent.setup();
    render(<Harness keyHints />);
    await user.keyboard('x{Enter}');
    expect(onConfirm).not.toHaveBeenCalled();
    await user.keyboard('{Control>}{Enter}{/Control}');
    await user.keyboard('{Meta>}{Enter}{/Meta}');
    expect(onConfirm.mock.calls).toEqual([['x'], ['x']]);
  });

  it('Ctrl+Enter sem o texto obrigatório avisa e não confirma', async () => {
    const user = userEvent.setup();
    render(<Harness keyHints required />);
    await user.keyboard('{Control>}{Enter}{/Control}');
    expect(onConfirm).not.toHaveBeenCalled();
    expect(screen.getByRole('alert').textContent).toBe('Obrigatório');
  });

  it('o teclado escreve, percorre os botões e cancela com Esc', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await user.keyboard('falta o total');
    expect(screen.getByRole<HTMLTextAreaElement>('textbox').value).toBe('falta o total');
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Cancelar' }));
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Recusar' }));
    await user.keyboard('{Enter}');
    expect(onConfirm).toHaveBeenCalledExactlyOnceWith('falta o total');
    await user.keyboard('{Escape}');
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(parentKeyDown.mock.calls.some(([event]) => event.key === 'Escape')).toBe(false);
  });

  it('as dicas mostram Esc e Ctrl+Enter sem mudar o nome dos botões', () => {
    render(<Harness keyHints />);
    for (const [name, key] of [
      ['Cancelar', 'Esc'],
      ['Recusar', 'Ctrl+Enter'],
    ] as const) {
      const hint = within(screen.getByRole('button', { name })).getByText(key);
      expect(hint.tagName).toBe('KBD');
      expect(hint.getAttribute('aria-hidden')).toBe('true');
    }
    expect(popoverCss).toMatch(
      /@media \(max-width: 719\.98px\) \{[^@]*\.actions \.key \{\s*display: none;/,
    );
  });

  it('labels troca as teclas mostradas', () => {
    render(<Harness keyHints labels={{ confirmKey: '⌘+Enter' }} />);
    expect(screen.getByText('⌘+Enter').tagName).toBe('KBD');
    expect(screen.getByText('Esc').tagName).toBe('KBD');
  });

  it('sem keyHints não há dica nem Ctrl+Enter', async () => {
    const user = userEvent.setup();
    const { container } = render(<Harness />);
    expect(container.querySelector('kbd')).toBeNull();
    await user.keyboard('{Control>}{Enter}{/Control}');
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('devolve o foco a quem o tinha ao fechar', () => {
    const { rerender } = render(<Harness open={false} />);
    const trigger = document.createElement('button');
    document.body.append(trigger);
    trigger.focus();
    rerender(<Harness open />);
    expect(document.activeElement).toBe(field());
    rerender(<Harness open={false} />);
    expect(document.activeElement).toBe(trigger);
    trigger.remove();
  });

  it('a explicação não usa a cor decorativa', () => {
    expect(popoverCss).not.toContain('--text-faint');
  });

  it('não tem violação de axe aberto, com erro e com as dicas', async () => {
    const { container } = render(
      <main>
        <h2>Pedidos</h2>
        <Harness keyHints required error="O arquivo mudou." />
      </main>,
    );
    expect(await axe(container)).toHaveNoViolations();
    fireEvent.click(screen.getByRole('button', { name: 'Recusar' }));
    expect(screen.getByRole('alert').textContent).toBe('Obrigatório');
    expect(await axe(container)).toHaveNoViolations();
  });
});

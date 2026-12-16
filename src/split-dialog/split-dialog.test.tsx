import { readFileSync } from 'node:fs';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, useState } from 'react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { SplitDialog, type SplitDialogProps } from './split-dialog';
import { axe } from 'vitest-axe';

const css = readFileSync('src/split-dialog/split-dialog.module.css', 'utf8');

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function close() {
    this.removeAttribute('open');
  };
});
afterEach(cleanup);

function Harness(props: Partial<SplitDialogProps>) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
        }}
      >
        Abrir
      </button>
      <SplitDialog
        title="Coleção Aurora"
        eyebrow="A-01"
        status={<span>Em revisão</span>}
        side={<button type="button">Item dos detalhes</button>}
        main={<pre>texto do documento</pre>}
        footer={<button type="button">Aceitar</button>}
        {...props}
        open={open}
        onClose={() => {
          props.onClose?.();
          setOpen(false);
        }}
      />
    </>
  );
}

function openDialog() {
  fireEvent.click(screen.getByRole('button', { name: 'Abrir' }));
}

describe('SplitDialog', () => {
  it('não renderiza nada fechado', () => {
    render(<Harness />);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('abre como modal com o título como nome acessível', () => {
    render(<Harness />);
    openDialog();
    const dialog = screen.getByRole('dialog', { name: 'Coleção Aurora' });
    expect(dialog.hasAttribute('open')).toBe(true);
    expect(within(dialog).getByRole('heading', { level: 2 }).textContent).toBe('Coleção Aurora');
  });

  it('mostra o selo antes do título e o estado depois', () => {
    render(<Harness />);
    openDialog();
    const head = screen.getByRole('heading', { level: 2 }).parentElement as HTMLElement;
    const text = head.textContent;
    expect(text.indexOf('A-01')).toBeLessThan(text.indexOf('Coleção Aurora'));
    expect(text.indexOf('Coleção Aurora')).toBeLessThan(text.indexOf('Em revisão'));
  });

  it('mostra os detalhes, o conteúdo e o rodapé', () => {
    render(<Harness />);
    openDialog();
    expect(
      within(screen.getByRole('region', { name: 'Detalhes' })).getByText('Item dos detalhes'),
    ).toBeTruthy();
    expect(
      within(screen.getByRole('region', { name: 'Conteúdo' })).getByText('texto do documento'),
    ).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Aceitar' })).toBeTruthy();
  });

  it('fecha pelo botão Fechar (Esc) e pelo Esc', () => {
    const onClose = vi.fn();
    render(<Harness onClose={onClose} />);
    openDialog();
    fireEvent.click(screen.getByRole('button', { name: 'Fechar (Esc)' }));
    expect(onClose).toHaveBeenCalledTimes(1);
    openDialog();
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('não fecha no Esc já tratado por um filho', () => {
    const onClose = vi.fn();
    render(
      <Harness
        onClose={onClose}
        side={
          <textarea
            aria-label="campo"
            onKeyDown={(event) => {
              if (event.key === 'Escape') event.preventDefault();
            }}
          />
        }
      />,
    );
    openDialog();
    fireEvent.keyDown(screen.getByLabelText('campo'), { key: 'Escape' });
    expect(onClose).not.toHaveBeenCalled();
  });

  it('prende o foco entre o primeiro e o último elemento', () => {
    render(<Harness />);
    openDialog();
    const dialog = screen.getByRole('dialog');
    const buttons = within(dialog).getAllByRole('button');
    const first = buttons[0] as HTMLElement;
    const last = buttons[buttons.length - 1] as HTMLElement;
    last.focus();
    fireEvent.keyDown(last, { key: 'Tab' });
    expect(document.activeElement).toBe(first);
    first.focus();
    fireEvent.keyDown(first, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(last);
  });

  it('devolve o foco ao gatilho ao fechar', () => {
    render(<Harness />);
    const trigger = screen.getByRole('button', { name: 'Abrir' });
    trigger.focus();
    openDialog();
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
    expect(document.activeElement).toBe(trigger);
  });

  it('troca o painel pelas abas', () => {
    const onPaneChange = vi.fn();
    render(<Harness onPaneChange={onPaneChange} />);
    openDialog();
    const tabs = screen.getByRole('tablist', { hidden: true });
    expect(tabs.getAttribute('aria-label')).toBe('Partes do diálogo');
    expect(
      within(tabs)
        .getByRole('tab', { name: 'Detalhes', hidden: true })
        .getAttribute('aria-selected'),
    ).toBe('true');
    fireEvent.click(within(tabs).getByRole('tab', { name: 'Conteúdo', hidden: true }));
    expect(
      screen.getByRole('region', { name: 'Detalhes' }).parentElement?.getAttribute('data-pane'),
    ).toBe('main');
    expect(onPaneChange).toHaveBeenCalledWith('main');
  });

  it('segue o painel controlado pela prop pane', () => {
    render(<Harness pane="main" />);
    openDialog();
    expect(
      screen.getByRole('tab', { name: 'Conteúdo', hidden: true }).getAttribute('aria-selected'),
    ).toBe('true');
  });

  it('passa className e atributos para o dialog', () => {
    render(<Harness className="extra" data-testid="modal" />);
    openDialog();
    const dialog = screen.getByTestId('modal');
    expect(dialog.tagName).toBe('DIALOG');
    expect(dialog.className).toContain('extra');
  });

  it('abre com Enter, prende o foco com Tab e fecha com Esc', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    const trigger = screen.getByRole('button', { name: 'Abrir' });
    await user.tab();
    await user.keyboard('{Enter}');
    const inner = screen.getByRole('button', { name: 'Item dos detalhes' });
    expect(document.activeElement).toBe(inner);
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Aceitar' }));
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Fechar (Esc)' }));
    await user.tab({ shift: true });
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Aceitar' }));
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('tabsLabel, sideLabel e mainLabel trocam os nomes', () => {
    render(<Harness tabsLabel="Parts" sideLabel="Details" mainLabel="Content" />);
    openDialog();
    const tabs = screen.getByRole('tablist', { hidden: true });
    expect(
      within(tabs)
        .getAllByRole('tab', { hidden: true })
        .map((tab) => tab.textContent),
    ).toEqual(['Details', 'Content']);
    expect(tabs.getAttribute('aria-label')).toBe('Parts');
    expect(screen.getByRole('region', { name: 'Content' })).toBeTruthy();
  });

  it('entrega o dialog ao ref', () => {
    const ref = createRef<HTMLDialogElement>();
    render(<Harness ref={ref} />);
    openDialog();
    expect(ref.current).toBe(screen.getByRole('dialog'));
  });

  it('as abas do celular têm foco visível e o título do painel não usa a cor decorativa', () => {
    expect(css).toMatch(/\.tabs button:focus-visible\s*\{[^}]*outline: /);
    expect(css).not.toContain('--text-faint');
  });

  it('o diálogo aberto não tem violações de axe', async () => {
    render(<Harness />);
    openDialog();
    const results = await axe(document.body, { rules: { region: { enabled: false } } });
    expect(results).toHaveNoViolations();
  });

  it('o rótulo usa a fonte mono do token', () => {
    expect(css).toMatch(/\.eyebrow\s*\{[^}]*font-family:\s*var\(--font-mono\)/);
  });

  it('o botão de fechar usa o alvo e o anel do token', () => {
    expect(css).toMatch(/\.close\s*\{[^}]*width:\s*var\(--tap-min\)/);
    expect(css).toMatch(
      /\.close:focus-visible\s*\{[^}]*outline: calc\(var\(--space\) \/ 2\) solid var\(--primary\)/,
    );
  });
});

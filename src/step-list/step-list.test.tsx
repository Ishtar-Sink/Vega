import { readFileSync } from 'node:fs';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { StepList } from './step-list';
import type { StepGroup } from './step-list.types';

const css = readFileSync('src/step-list/step-list.module.css', 'utf8');

afterEach(cleanup);

const groups: readonly StepGroup[] = [
  {
    id: 'g1',
    label: 'Preparação',
    items: [
      {
        id: 'a',
        label: 'Receber o pedido',
        meta: '1 de 4',
        state: 'done',
        stateLabel: 'Concluído',
      },
      { id: 'b', label: 'Separar os itens', state: 'attention', stateLabel: 'Pede atenção' },
    ],
  },
  {
    id: 'g2',
    label: 'Execução',
    items: [
      { id: 'c', label: 'Embalar', state: 'pending', stateLabel: 'Pendente' },
      { id: 'd', label: 'Revisar', state: 'failed', stateLabel: 'Falhou' },
      { id: 'e', label: 'Publicar', state: 'skipped', stateLabel: 'Pulado' },
      { id: 'f', label: 'Fechar', state: 'blocked', stateLabel: 'Bloqueado' },
    ],
  },
];

function renderList(props: Partial<Parameters<typeof StepList>[0]> = {}) {
  return render(
    <StepList label="Passos" groups={groups} current="b" onSelect={vi.fn()} {...props} />,
  );
}

describe('StepList', () => {
  it('nav com o nome de label e um grupo por item de groups', () => {
    renderList();
    const nav = screen.getByRole('navigation', { name: 'Passos' });
    expect(
      within(nav)
        .getAllByRole('group')
        .map((g) => g.getAttribute('aria-label')),
    ).toEqual(['Preparação', 'Execução']);
  });

  it('cada item é um botão que chama onSelect com o id', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    renderList({ onSelect });
    expect(screen.getAllByRole('button')).toHaveLength(6);
    await user.click(screen.getByRole('button', { name: /Embalar/ }));
    expect(onSelect).toHaveBeenCalledWith('c');
  });

  it('o item de current leva aria-current step e os demais não', () => {
    renderList();
    const atuais = screen
      .getAllByRole('button')
      .filter((b) => b.getAttribute('aria-current') === 'step');
    expect(atuais).toHaveLength(1);
    expect(atuais[0]?.textContent).toContain('Separar os itens');
  });

  it('stateLabel é lido junto com o rótulo do item', () => {
    renderList();
    expect(screen.getByRole('button', { name: 'Receber o pedido 1 de 4 Concluído' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Fechar Bloqueado' })).toBeTruthy();
  });

  it('meta aparece quando informado', () => {
    renderList();
    expect(screen.getByText('1 de 4')).toBeTruthy();
    expect(screen.queryByText('2 de 4')).toBeNull();
  });

  it('cada estado leva o data-state correspondente', () => {
    renderList();
    const estados = screen.getAllByRole('button').map((b) => b.getAttribute('data-state'));
    expect(estados).toEqual(['done', 'attention', 'pending', 'failed', 'skipped', 'blocked']);
  });

  it('mode rail esconde o texto visível e mantém o nome acessível', () => {
    const { container } = renderList({ mode: 'rail' });
    const botao = screen.getByRole('button', { name: 'Embalar Pendente' });
    expect(botao.getAttribute('title')).toBe('Embalar');
    expect(container.querySelector('nav')?.getAttribute('data-mode')).toBe('rail');
    expect(
      container.querySelectorAll('[data-state] span:not([aria-hidden])').length,
    ).toBeGreaterThan(0);
  });

  it('header aparece acima dos grupos', () => {
    renderList({ header: <span>Filtros</span> });
    const nav = screen.getByRole('navigation');
    const filtros = screen.getByText('Filtros');
    const primeiroGrupo = within(nav).getAllByRole('group')[0] as HTMLElement;
    expect(
      filtros.compareDocumentPosition(primeiroGrupo) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it('percorre as etapas com Tab e escolhe com Enter', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    renderList({ onSelect });
    const [first, second, third] = screen.getAllByRole('button');
    await user.tab();
    expect(document.activeElement).toBe(first);
    await user.tab();
    expect(document.activeElement).toBe(second);
    await user.tab();
    expect(document.activeElement).toBe(third);
    await user.keyboard('{Enter}');
    expect(onSelect).toHaveBeenCalledExactlyOnceWith('c');
  });

  it('passa className e atributos para a navegação', () => {
    renderList({ className: 'extra', id: 'passos' });
    const nav = screen.getByRole('navigation', { name: 'Passos' });
    expect(nav.id).toBe('passos');
    expect(nav.className).toContain('extra');
    expect(nav.className).toContain('root');
  });

  it('o foco usa o contorno, inclusive no item atual', () => {
    expect(css).toMatch(
      /\.step:focus-visible\s*\{[^}]*outline: calc\(var\(--space\) \/ 2\) solid var\(--primary\)/,
    );
    expect(css).not.toContain('--focus-ring');
  });

  it('sem violação de axe', async () => {
    const { container } = renderList();
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});

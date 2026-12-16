import { readFileSync } from 'node:fs';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { afterEach, describe, expect, it } from 'vitest';
import { Breadcrumbs } from './breadcrumbs';
import type { BreadcrumbItem, RenderBreadcrumbLink } from './breadcrumbs.types';

afterEach(cleanup);

const items: readonly BreadcrumbItem[] = [
  { id: 'inicio', label: 'Início', href: '#inicio' },
  { id: 'acervo', label: 'Acervo', href: '#acervo' },
  { id: 'colecao', label: 'Coleção', href: '#colecao' },
  { id: 'albuns', label: 'Álbuns', href: '#albuns' },
  { id: 'aurora', label: 'Aurora' },
];

describe('Breadcrumbs', () => {
  it('renderiza uma lista ordenada dentro de nav com o nome de labels.navigation', () => {
    const { rerender } = render(<Breadcrumbs items={items.slice(0, 2)} />);
    const nav = screen.getByRole('navigation', { name: 'Trilha' });
    expect(nav.querySelector('ol')).not.toBeNull();
    rerender(<Breadcrumbs items={items.slice(0, 2)} labels={{ navigation: 'Caminho' }} />);
    expect(screen.getByRole('navigation', { name: 'Caminho' })).toBeTruthy();
  });

  it('cada elo acima do atual é um link com href', () => {
    render(<Breadcrumbs items={items.slice(0, 3)} />);
    expect(screen.getByRole('link', { name: 'Início' }).getAttribute('href')).toBe('#inicio');
    expect(screen.getByRole('link', { name: 'Acervo' }).getAttribute('href')).toBe('#acervo');
  });

  it('o último item leva aria-current page e não é link', () => {
    render(<Breadcrumbs items={items.slice(0, 3)} />);
    const atual = screen.getByText('Coleção').closest('[aria-current]');
    expect(atual?.getAttribute('aria-current')).toBe('page');
    expect(screen.queryByRole('link', { name: 'Coleção' })).toBeNull();
  });

  it('item sem href vira texto', () => {
    render(
      <Breadcrumbs
        items={[
          { id: 'a', label: 'Sem destino' },
          { id: 'b', label: 'Atual' },
        ]}
      />,
    );
    expect(screen.getByText('Sem destino')).toBeTruthy();
    expect(screen.queryAllByRole('link')).toHaveLength(0);
  });

  it('com até maxItems itens não há botão de mais', () => {
    render(<Breadcrumbs items={items.slice(0, 4)} />);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
  });

  it('com cinco itens e maxItems 4 o primeiro e os dois últimos ficam e os do meio vão para o botão Mais níveis', () => {
    render(<Breadcrumbs items={items} maxItems={4} />);
    expect(screen.getByRole('link', { name: 'Início' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Álbuns' })).toBeTruthy();
    expect(screen.getByText('Aurora')).toBeTruthy();
    expect(screen.queryByRole('link', { name: 'Acervo' })).toBeNull();
    expect(screen.queryByRole('link', { name: 'Coleção' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Mais níveis' })).toBeTruthy();
  });

  it('o botão abre a lista dos elos do meio com aria-expanded true e Escape a fecha devolvendo o foco ao botão', async () => {
    const user = userEvent.setup();
    render(<Breadcrumbs items={items} maxItems={4} />);
    const botao = screen.getByRole('button', { name: 'Mais níveis' });
    expect(botao.getAttribute('aria-expanded')).toBe('false');
    await user.click(botao);
    expect(botao.getAttribute('aria-expanded')).toBe('true');
    const lista = document.getElementById(botao.getAttribute('aria-controls') ?? '') as HTMLElement;
    expect(
      within(lista)
        .getAllByRole('link')
        .map((a) => a.textContent),
    ).toEqual(['Acervo', 'Coleção']);
    within(lista).getByRole('link', { name: 'Acervo' }).focus();
    await user.keyboard('{Escape}');
    expect(botao.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(botao);
    expect(screen.queryByRole('link', { name: 'Acervo' })).toBeNull();
  });

  it('o teclado abre os níveis do meio com Enter, percorre os links com Tab e fecha com Esc', async () => {
    const user = userEvent.setup();
    render(<Breadcrumbs items={items} maxItems={4} />);
    await user.tab();
    await user.tab();
    const botao = screen.getByRole('button', { name: 'Mais níveis' });
    expect(document.activeElement).toBe(botao);
    await user.keyboard('{Enter}');
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('link', { name: 'Acervo' }));
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('link', { name: 'Coleção' }));
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('link', { name: 'Acervo' })).toBeNull();
    expect(document.activeElement).toBe(botao);
  });

  it('repassa className e atributos ao nav', () => {
    render(<Breadcrumbs items={items} className="extra" data-testid="trilha" />);
    const nav = screen.getByTestId('trilha');
    expect(nav.tagName).toBe('NAV');
    expect(nav.className).toContain('extra');
  });

  it('renderLink desenha cada elo', () => {
    const renderLink: RenderBreadcrumbLink = (item, props) => (
      <a href={`/r/${item.id}`} data-custom="sim" className={props.className}>
        {props.children}
      </a>
    );
    render(<Breadcrumbs items={items.slice(0, 3)} renderLink={renderLink} />);
    const link = screen.getByRole('link', { name: 'Acervo' });
    expect(link.getAttribute('href')).toBe('/r/acervo');
    expect(link.getAttribute('data-custom')).toBe('sim');
  });

  it('adornment aparece ao lado do rótulo', () => {
    render(
      <Breadcrumbs
        items={[
          { id: 'a', label: 'Início', href: '#a', adornment: <i data-testid="ornamento" /> },
          { id: 'b', label: 'Atual' },
        ]}
      />,
    );
    const link = screen.getByRole('link', { name: 'Início' });
    expect(within(link).getByTestId('ornamento')).toBeTruthy();
  });

  it('com keepFirst falso e maxItems 2 ficam só os dois últimos e o resto vai para o botão Mais níveis, sem separador antes dele', async () => {
    const user = userEvent.setup();
    render(<Breadcrumbs items={items} keepFirst={false} maxItems={2} />);
    expect(screen.queryByRole('link', { name: 'Início' })).toBeNull();
    expect(screen.queryByRole('link', { name: 'Acervo' })).toBeNull();
    expect(screen.getByRole('link', { name: 'Álbuns' })).toBeTruthy();
    expect(screen.getByText('Aurora')).toBeTruthy();
    const botao = screen.getByRole('button', { name: 'Mais níveis' });
    expect(botao.closest('li')?.querySelector('[aria-hidden="true"]')).toBeNull();
    await user.click(botao);
    const lista = document.getElementById(botao.getAttribute('aria-controls') ?? '');
    expect(Array.from(lista?.querySelectorAll('a') ?? []).map((link) => link.textContent)).toEqual([
      'Início',
      'Acervo',
      'Coleção',
    ]);
  });

  it('com keepFirst falso e até maxItems itens mostra todos, sem botão', () => {
    render(<Breadcrumbs items={items.slice(0, 2)} keepFirst={false} maxItems={2} />);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  it('sem violação de axe', async () => {
    const user = userEvent.setup();
    const { container } = render(<Breadcrumbs items={items} maxItems={4} />);
    expect(await axe(container)).toHaveNoViolations();
    await user.click(screen.getByRole('button', { name: 'Mais níveis' }));
    expect(await axe(container)).toHaveNoViolations();
  });

  it('sem espaço, cada nível encolhe com reticências, sem cobrir o vizinho', () => {
    const css = readFileSync('src/breadcrumbs/breadcrumbs.module.css', 'utf8');
    render(<Breadcrumbs items={items.slice(0, 2)} />);
    const link = screen.getByRole('link', { name: 'Início' });
    expect(link.querySelector('span')?.className).toMatch(/label/);
    expect(css).toMatch(/\.label\s*\{[^}]*overflow: hidden;[^}]*text-overflow: ellipsis/);
    expect(css).toMatch(/\.current,\n\.moreButton\s*\{[^}]*min-width: 0/);
  });
});

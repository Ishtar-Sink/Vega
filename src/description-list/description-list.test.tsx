import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen, within } from '@testing-library/react';
import { createRef } from 'react';
import { axe } from 'vitest-axe';
import { DescriptionList } from './description-list';

const css = readFileSync(join(import.meta.dirname, 'description-list.module.css'), 'utf8');
const ITEMS = [
  { label: 'Status', value: 'Aprovada' },
  { label: 'Autor', value: 'Ana' },
  { label: 'Atualizada', value: '08/12/2026' },
];

describe('DescriptionList', () => {
  it('has no axe violations', async () => {
    const { container } = render(<DescriptionList items={ITEMS} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('renders one term and one description per item', () => {
    const { container } = render(<DescriptionList items={ITEMS} />);
    expect(container.firstElementChild?.tagName).toBe('DL');
    expect(screen.getAllByRole('term').map((el) => el.textContent)).toEqual([
      'Status',
      'Autor',
      'Atualizada',
    ]);
    expect(screen.getAllByRole('definition').map((el) => el.textContent)).toEqual([
      'Aprovada',
      'Ana',
      '08/12/2026',
    ]);
  });

  it('groups each term with its value', () => {
    const { container } = render(<DescriptionList items={ITEMS} />);
    const list = container.firstElementChild as HTMLElement;
    const terms = screen.getAllByRole('term');
    const definitions = screen.getAllByRole('definition');
    terms.forEach((term, index) => {
      expect(term.parentElement).toBe(definitions[index]?.parentElement);
      expect(term.parentElement?.tagName).toBe('DIV');
      expect(term.parentElement?.parentElement).toBe(list);
    });
    expect(list.children).toHaveLength(3);
  });

  it('accepts rich content as the value', () => {
    render(
      <DescriptionList
        items={[{ label: 'Spec', value: <a href="/specs/SPEC-001">SPEC-001</a> }]}
      />,
    );
    const link = screen.getByRole('link', { name: 'SPEC-001' });
    expect(within(screen.getByRole('definition')).getByRole('link')).toBe(link);
  });

  it('passes className, style, data attributes and ref to the list', () => {
    const ref = createRef<HTMLDListElement>();
    render(
      <DescriptionList
        ref={ref}
        items={ITEMS}
        className="extra"
        style={{ marginTop: '4px' }}
        data-testid="lista"
      />,
    );
    const root = screen.getByTestId('lista');
    expect(root.tagName).toBe('DL');
    expect(root).toHaveClass('extra');
    expect(root.className).toMatch(/root/);
    expect(root.style.marginTop).toBe('4px');
    expect(ref.current).toBe(root);
  });

  it('keeps the stylesheet free of literal colors, pixels and durations', () => {
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|\d+(\.\d+)?px|\d+ms/i);
    expect(css).not.toMatch(/rgb\(/);
  });
});

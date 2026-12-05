import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const css = readFileSync(join(import.meta.dirname, 'chart-core.module.css'), 'utf8');
const block = (selector: string) => {
  const escaped = selector.replace(/[.:]/g, (char) => '\\' + char);
  return new RegExp('(?:^|\\n)' + escaped + '\\s*\\{([^}]*)\\}').exec(css)?.[1] ?? '';
};

describe('chart-core styles', () => {
  it('fades marks only with motion tokens', () => {
    expect(block('.mark')).toMatch(
      /transition:\s*opacity var\(--motion-fast\) var\(--motion-ease-standard\)/,
    );
    const declarations = css.match(/(?:transition|animation):[^;]*/g) ?? [];
    for (const declaration of declarations.filter((d) => !/:\s*none/.test(d))) {
      expect(declaration).toContain('var(--motion-');
    }
  });

  it('turns transitions off with reduced motion', () => {
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.mark\s*\{[^}]*transition:\s*none/,
    );
  });

  it('shows a focus ring on the focused mark', () => {
    expect(block('.mark:focus-visible')).toContain(
      'outline: calc(var(--space) / 2) solid var(--primary)',
    );
  });

  it('dims a mark without changing its color', () => {
    const dimmed = block('.dimmed');
    expect(dimmed).toContain('opacity:');
    expect(dimmed).not.toContain('fill');
  });

  it('declares no literal color', () => {
    expect(css).not.toMatch(/#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/);
  });
});

### Baseline

- `pnpm vitest run src/theme --reporter=verbose 2>&1 | grep -E '^ *(✓|×)' | sed -E 's/ [0-9]+ms$//' | sort`
- `pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/theme/' | sort`
- `pnpm exec eslint src/theme --max-warnings 0`
- `pnpm vitest run src/index.test.ts 2>&1 | grep -E '^ *(Test Files|Tests) '`

### Verificação

```bash
# evidência: testes-paleta.txt
pnpm vitest run src/theme/chart-palette.test.ts --reporter=verbose
pnpm vitest run src/theme src/index.test.ts
test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/theme/' || true)"
pnpm exec eslint src/theme --max-warnings 0
pnpm exec prettier --check src/theme
test "$(wc -l < src/theme/chart-palette.ts)" -le 200 && echo 'OK: chart-palette.ts com até 200 linhas'
```

Resultado esperado: todos com código 0; o primeiro com os seis casos de ΔE de referência aprovados.

### Evidências

- `testes-paleta.txt` (automática, da verificação)
  - Título: Checagem aprova a paleta padrão e aponta as fracas
  - Mostra: a checagem não acusa nada nas duas paletas padrão nem num tema sem paleta, aponta as vizinhas quase iguais, a cor clara demais e a cor cinza, e mede a separação com os mesmos números da referência.
  - Cobre: RF-05, CT-05, RNF-01, RNF-02
  - Onde olhar: as linhas `✓` de `chart-palette.test.ts`, com os seis casos de ΔE no topo, e o resumo no fim.
  - Trecho: as linhas `light chart4–chart5 in normal vision matches the reference ΔE 20.5`, `light chart4–chart5 in deutan vision matches the reference ΔE 17`, `dark chart5–chart6 in deutan vision matches the reference ΔE 10.1`, `finds nothing wrong in the default palettes`, `checks the Ishtar Sink palette when a theme has none`, `points two nearly equal neighbors`, `points a color out of the lightness range` e `points a gray color below the minimum chroma`.
  - Falha: se aparecer `FAIL`, a checagem quebrou; se aparecer `Tests  1 failed` ou mais falhas, a conversão de cor, a simulação de daltonismo ou uma checagem difere do esperado; se aparecer `No test files found`, o arquivo de teste não foi criado.
  - Requer: `src/theme/chart-palette.test.ts`

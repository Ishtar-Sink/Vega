<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Publica os componentes e os ícones da 0.5.0 pelo índice do pacote, documenta tudo no README e no CHANGELOG e sobe a versão para 0.5.0, medindo as dependências contra a tag `v0.4.0`.

**Como funciona**

O teste do índice vem primeiro: `RUNTIME_EXPORTS` e `PublicTypes` ganham os 8 valores e os 7 tipos novos, e um teste novo lê os arquivos `*.utils.ts`, `*.constants.ts` e `use-*.ts` das seis pastas novas e garante que nenhum nome exportado por eles sai pelo pacote. Assim, o teste acompanha o que as TASK-08 a TASK-13 criarem, sem lista fixa de internos.

O índice tem 189 linhas e passaria de 200 com duas linhas por componente e os dois ícones. O bloco dos ícones vira `export * from './icons'`, como o tema já faz desde a 0.4.0: o barril dos ícones é a lista exata do que eles publicam e passa a trazer `FileIcon` e `KanbanIcon`. Os seis componentes entram com um `export` e um `export type` cada, depois dos gráficos.

Depois vêm o `package.json` em 0.5.0, a entrada do CHANGELOG e o README, com a fonte mono em Temas, as variantes novas na tabela de componentes, o grupo Dados e quadro, os 38 ícones e uma seção com o exemplo. Cada documento tem um comando que confere os nomes contra o `dist` montado; os dois falham antes da escrita. Esta tarefa não mexe no Figma: os componentes já foram desenhados pelas tarefas que os criaram.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/index.ts` | Seis componentes com os tipos das props; o bloco dos ícones vira `export * from './icons'` | RF-23, [project/architecture-03], [project/code-style-08] |
| `src/index.test.ts` | 8 valores e 7 tipos novos na superfície e o teste `não exporta os internos dos componentes da 0.5.0` | CT-23 |
| `package.json` | `version` de `0.4.0` para `0.5.0`, `dependencies` intactas | RF-24, RNF-03, decisão 6 da spec |
| `CHANGELOG.md` | Entrada `[0.5.0]` com os quatro grupos | RF-24, CT-24 |
| `README.md` | Fonte mono, variantes na tabela, grupo e seção Dados e quadro, 38 ícones | RF-24, CT-24, RN-01, RN-03, RN-04 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| D-01: O bloco dos ícones no índice vira `export * from './icons'`. | Listar os 38 ícones um a um, como hoje. | O índice passaria de 200 linhas ([project/code-style-08]); o barril já é a lista exata, e o teste de superfície exata barra qualquer nome a mais, como no `export * from './theme'` da 0.4.0. |
| D-02: O teste dos internos lê os `export` dos arquivos internos das seis pastas na hora. | Uma lista fixa de nomes, como a dos gráficos. | Os nomes internos são decididos pelas TASK-08 a TASK-13; ler os arquivos não depende de copiar a lista de cada `tecnico.md`. |
| D-03: Os tipos públicos são os do contrato da spec, mais os registrados nos `tecnico.md`. | Exportar todo tipo dos `*.types.ts`. | Um nome exportado vira contrato a manter; o passo 2 só acrescenta o que outra tarefa registrou como público. |
| D-04: As dependências são comparadas com `git show v0.4.0:package.json`. | Comparar com o `package.json` do início da tarefa. | A versão publicada é a referência de RNF-03; uma dependência entrada em outra tarefa da spec também aparece. |
| D-05: A seção nova do README se chama "Dados e quadro" e fica entre Gráficos e Tema próprio. | Espalhar os componentes pelos grupos existentes. | Os seis formam um grupo de leitura de dados novo, como Gráficos na 0.4.0, e o grupo deixa claro o que entrou na 0.5.0. |
| D-06: Sem passo de publicação no npm. | Publicar a 0.5.0 ao fim da tarefa. | A publicação é feita pela CI com provenance ([project/security-04]). |

**Riscos**

- Um tipo público a mais registrado por outra tarefa muda a lista do teste; o passo 2 manda acrescentá-lo e registrar a diferença aqui.
- O `export *` dos ícones publica qualquer nome que o barril ganhar no futuro; o teste de superfície exata acusa quando roda.
- O exemplo do README depende das props reais dos tipos; o `readme-pacote.txt` confere os nomes importados contra o `dist`, e o `pnpm lint` passa o Prettier no README.

**Referências**

RF-23, RF-24, CT-23, CT-24, RNF-03, RN-01 a RN-04, CA-06; decisões 3, 6 e 7 da spec. Na onda 2, a TASK-16 não divide arquivos com a TASK-14 e a TASK-15, que só mexem em `docs/figma.md`, `docs/figma-retrato.json` e no Figma; ela lê os `src/` alterados pelas TASK-01 a TASK-13 da onda 1.

**O que foi feito**

- `src/index.ts`: o bloco dos ícones virou `export * from './icons'` e os seis componentes entraram com um `export` e um `export type` cada (`DataTable` com `DataTableProps` e `DataTableColumn`). O índice ficou com menos de 200 linhas (`wc -l` conferido na evidência `exportacoes.txt`).
- `src/index.test.ts`: `RUNTIME_EXPORTS` e `PublicTypes` ganharam os 8 valores e os 7 tipos novos, e o teste `não exporta os internos dos componentes da 0.5.0` lê os `*.utils.ts`, `*.constants.ts` e `use-*.ts` das seis pastas (4 nomes internos conferidos, 0 vazados). 153 testes passam no arquivo.
- `package.json`: `version` 0.5.0, `dependencies` iguais às da tag `v0.4.0` (`dependencias.txt`).
- `CHANGELOG.md`: entrada `[0.5.0]` com os quatro grupos, 24 de 24 itens conferidos e as variantes `danger`, `compact` e `pill`.
- `README.md`: fonte mono em Temas, variantes na tabela, grupo e seção Dados e quadro, 38 ícones; nenhum nome importado ausente do `dist`.

**Verificação**

Testes reaproveitados da rodada de 2026-12-08T21:10:03Z. Suíte completa: 100 arquivos e 1250 testes passando, Prettier sem arquivo listado. Regressão: 4 comandos iguais, 1 com acréscimo de 9 linhas (os testes novos do índice) e 4 mudanças esperadas. `dist/index.d.ts` traz os 7 tipos novos.

**Pontos de atenção**

As decisões D-01 a D-06 acima valem como entregues. O Figma não faz parte desta tarefa (vai no lote da TASK-14).

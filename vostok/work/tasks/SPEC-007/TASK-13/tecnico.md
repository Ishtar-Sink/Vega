<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Publica os gráficos pelo índice do pacote, documenta a paleta e os componentes no README e no CHANGELOG, sobe a versão para 0.4.0, mede dependências e tamanho contra a tag `v0.3.0`, confere os dez gráficos no Figma e prepara a paleta no documento de identidade da organização, parando antes do commit e do push.

**Como funciona**

O teste do índice vem primeiro: `RUNTIME_EXPORTS` e `PublicTypes` ganham os 12 valores e os 15 tipos novos, e um teste novo garante que nenhum nome interno de `src/chart-core/` (escalas, caminhos, hooks, o contexto do quadro, `DEFAULT_CHART_LABELS`) sai pelo pacote. O índice ganha duas linhas por componente e uma linha com `ChartSeries` e `ChartLabels`; o bloco do tema vira `export * from './theme'`, porque o barril do tema já é a lista exata do que ele publica e passa a trazer `checkChartPalette`, `CHART_TOKENS`, `ChartToken` e `ChartPaletteViolation`.

Depois vêm o `package.json` em 0.4.0, a entrada do CHANGELOG com o exemplo de CSS e a seção "Gráficos" do README. Cada documento tem um comando que lê o texto e confere os nomes, as dezesseis cores contra o `dist` montado e os blocos de código; os dois falham antes da escrita. A conferência do Figma só lê: um script grava `conferencia.json` com os dez componentes, as variações, os valores soltos e a assinatura, e a Verificação compara com o código, o mapa e o retrato. Diferença ali é defeito da tarefa que desenhou o componente, e a tarefa para.

As medidas usam a tag `v0.3.0`: as dependências saem de `git show v0.3.0:package.json`, e o tamanho sai de um worktree temporário da tag montado com `vite build --minify` e com o `index.js` comprimido por `gzip -9 -n` (30402 bytes na 0.3.0; 112856 sem compressão), comparado com a árvore atual montada e comprimida do mesmo jeito.

Por fim, a subseção "Paleta de gráficos" entra em `../org/docs/identidade-ecossistema.md`, conferida contra as cores do `dist`; o commit e o push nesse repositório esperam o aval do usuário.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/index.ts` | Dez componentes, os tipos das props, `ChartSeries`, `ChartLabels`; o bloco do tema vira `export * from './theme'` | RF-24, [project/architecture-03], [project/code-style-08] |
| `src/index.test.ts` | 12 valores e 15 tipos novos na superfície e o teste `não exporta os internos dos gráficos` | CT-22, decisão 20 da spec |
| `package.json` | `version` de `0.3.0` para `0.4.0`, `dependencies` intactas | RF-23, RNF-03 |
| `CHANGELOG.md` | Entrada `[0.4.0]` com os quatro grupos, a paleta opcional e o exemplo de CSS nos dois temas | RF-23, CT-21, RN-06 |
| `README.md` | Item da paleta em Temas, linha Gráficos na tabela, seção "Gráficos" com tokens, regra de uso, exemplo e sobrescrita | RF-23, CT-21, RN-01 a RN-05 |
| `vostok/work/tasks/SPEC-007/figma/conferencia.json` | Leitura de volta dos dez gráficos do arquivo "Vega" | RF-25, CT-23 |
| `../org/docs/identidade-ecossistema.md` (fora do projeto) | Subseção "Paleta de gráficos", com commit e push só com o aval | RN-06, RN-07 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| D-01: O bloco do tema no índice vira `export * from './theme'`. | Listar os nomes do tema um a um, como hoje. | O índice tem 195 linhas e passaria de 200 com os gráficos; o barril do tema já é a lista exata do que ele publica, e o teste `exporta só a superfície pública` barra qualquer nome a mais. |
| D-02: O índice exporta só o que a spec cita; nada de `src/chart-core/`, nem `DEFAULT_CHART_LABELS`. | Exportar os textos padrão, como `DEFAULT_COLOR_FIELD_LABELS`. | A decisão 20 da spec mantém o núcleo interno; o produto troca os textos pela prop `labels`, e um nome exportado vira contrato a manter. |
| D-03: Tamanho medido pela tag `v0.3.0`, num worktree temporário, com `vite build --minify` dos dois lados e o `index.js` comprimido com `gzip -9 -n`. | Usar o baseline da TASK-03 ou o `dist` normal. | O build em modo biblioteca não minifica, e RNF-07 fala do JS minificado e comprimido com gzip (ajuste 5 da spec, pelo usuário); medir os dois lados do mesmo jeito, na hora, não depende de um número gravado antes. |
| D-04: Dependências comparadas com `git show v0.3.0:package.json`. | Comparar com o `package.json` do início da tarefa. | A versão publicada é a referência de RNF-03; uma dependência entrada em outra tarefa da spec também aparece. |
| D-05: A conferência do Figma só lê e para em qualquer diferença. | Corrigir o Figma, o mapa ou o retrato aqui. | Cada componente pertence à tarefa que o desenhou; corrigir aqui esconderia o defeito e mudaria arquivos fora do "Mudar". |
| D-06: `../org` fica fora do "Mudar", com o passo 12 parando antes do commit e do push. | Commitar e publicar junto, ou deixar a mudança para depois da spec. | O "Mudar" só aceita caminhos do projeto, e o repositório da organização é público para os outros produtos; RN-07 pede a paleta lá, e o efeito externo exige o aval ([agent/boundaries-05]). |
| D-07: A conferência do README e do documento da organização compara as cores com o `dist` montado. | Comparar com valores fixos no comando. | As cores vêm de `src/theme/tokens.ts`; se a TASK-01 ou um ajuste as mudar, o comando acompanha sem edição. |
| D-08: Sem passo de publicação no npm. | Publicar a 0.4.0 ao fim da tarefa. | A spec não tem critério de publicação, e a publicação é feita pela CI com provenance ([project/security-04]). |

**Riscos**

- Um tipo público a mais registrado por outra tarefa (por exemplo, `ChartFrameColumn`) muda a lista do teste; o passo 1 manda acrescentá-lo e registrar a diferença aqui.
- O `export *` do tema publica qualquer nome que o barril do tema ganhar no futuro; o teste de superfície exata acusa, mas só quando roda.
- O worktree da medida usa o `node_modules` atual por link; se a 0.3.0 precisar de outra versão de uma ferramenta de build, o número da 0.3.0 muda e a Falha de `tamanho-dist.txt` aponta isso.
- A conferência do Figma depende das leituras das TASK-04 a TASK-12; um componente refeito no Figma depois da sua tarefa muda a assinatura e dá `retrato_faltando`.
- `../org` pode estar em outra branch ou com mudança de outro assunto; o passo 11 para e pergunta antes de escrever.

**Referências**

RF-23, RF-24, RF-25; RN-01 a RN-07; CT-21, CT-22, CT-23; RNF-03, RNF-07; decisões 2, 15, 20, 24 e 26 da spec. Na onda 6, a TASK-13 está sozinha: nenhum arquivo em comum na mesma onda. Ela lê `docs/figma.md` e `docs/figma-retrato.json`, alterados pelas TASK-05 a TASK-12 nas ondas anteriores.

**O que foi feito**

Tudo saiu como planejado, com cinco pontos que valem registro.

- **Limite de tamanho (RNF-07).** O usuário ajustou a spec (ajuste 5) para medir o acréscimo com `gzip -9`. A 0.3.0 pesa 30402 bytes e a árvore atual pesa 42518 bytes, um acréscimo de 12116 bytes contra o limite de 40960. Sem compressão, o acréscimo era de 44238 bytes e passava do limite antigo.
- **Tipo público a mais.** O `export * from './theme'` também publica `ChartVision`, que ninguém tinha listado. O revisor apontou isso, e o tipo entrou na lista: são 15 tipos novos no total.
- **Documento da organização.** A paleta foi levada a `../org/docs/identidade-ecossistema.md`, na seção "Paleta de gráficos". O commit é o 8ac9e96, com push na branch `docs/tokens-da-vega`, e os dois só aconteceram com o aval do usuário. Hoje o repositório está sem mudança pendente e alinhado com a origem.
- **Exemplo do README.** O exemplo precisou de `series ... as const` para o TypeScript tipar `d[k]` com as chaves das séries.
- **Só nas evidências (ajustes 3 a 5 da tarefa).** A `Falha:` passou a citar o valor errado por extenso. Os comandos de `exportacoes.txt` e `suite-completa.txt` foram para uma linha só, para a evidência guardar a saída inteira (memória ISS-001). Nenhum código mudou nesses ajustes.

**Resultado conferido**

| Conferência | Resultado |
|---|---|
| Exportações | 10 componentes, `checkChartPalette` e `CHART_TOKENS` no índice; 0 internos do núcleo vazados; índice com 189 linhas |
| Suíte e lint | 1152 testes passam; ESLint e Prettier sem aviso |
| Dependências | Iguais às da 0.3.0; versão 0.3.0 para 0.4.0 |
| CHANGELOG | 19 itens de 19; variáveis `--chart-N` nos dois temas: 8 de 8; paleta escura marcada como provisória |
| README | 14 nomes importados, 0 ausentes no `dist`; 16 de 16 cores da paleta |
| Figma | 10 componentes e 17 variações; zero diferenças com código, mapa e retrato |
| Organização | 16 de 16 cores claras e escuras; commit 8ac9e96 já enviado |


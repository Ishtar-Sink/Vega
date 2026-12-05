# TASK-07: BarChart

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-007
- **Status:** pending
- **Onda:** 4
- **Dependências:** TASK-05

## Arquivos

- [Execução](execucao.md): o que ler, mudar e os passos.
- [Verificação](verificacao.md): baseline, comandos e evidências.
- [Critérios](criterios.md): quando a tarefa está concluída.
- [Resumo executivo](executivo.md)
- [Detalhes técnicos](tecnico.md)
- [Registro](registro.md): etapas da execução e histórico de ajustes.

## Card

- **Título:** BarChart
- **Tipo:** historia
- **Descrição:** Barras verticais e horizontais, simples, empilhadas e agrupadas, com eixo de tempo, "Outros" somado por categoria, dica aberta pela marca e teclado (parte do `BarChart` do CT-18), no código e no Figma.
- **Critérios de aceite:**
  - [ ] A barra da primeira série é pintada pela variável `--chart-1`, sem cor fixa, e o arquivo de tokens declara essa variável no tema claro e no escuro (CT-06).
  - [ ] Com dez séries, oito aparecem coloridas e as duas últimas viram uma série "Outros", na cor neutra de borda, com os valores somados em cada categoria (RF-08, CT-08).
  - [ ] O gráfico desenha barras verticais e horizontais nos modos simples, empilhado e agrupado, com o número e a posição certos em cada caso, e com eixo de dia e de hora em intervalo regular (RF-09, CT-09).
  - [ ] No empilhado, os valores negativos ficam abaixo do zero, separados dos positivos (CB-02).
  - [ ] Uma hora sem dado fica vazia, e o eixo de tempo mantém o intervalo regular (CB-09).
  - [ ] A dica abre com o mouse e com o foco do teclado e mostra a categoria, as séries e os valores formatados (CT-16).
  - [ ] No empilhado de 3 séries × 4 categorias, o Tab entra na primeira barra, → vai à categoria 2, ↓ à série 2, End à categoria 4 e o Tab seguinte sai do gráfico, e cada barra tem nome com série, categoria e valor (CT-18).
  - [ ] Fora de um `ChartFrame`, o gráfico não desenha legenda e, com duas séries ou mais, avisa no console em desenvolvimento; esconder uma série não muda a cor das outras (RF-07, RF-18).
  - [ ] O gráfico passa no axe, acompanha a largura do contêiner, repassa as props nativas e o `ref`, anima só com os tokens de movimento e nunca pinta texto com a cor de uma série (RNF-04, RNF-05, RNF-06, RNF-08).
  - [ ] A pasta `src/bar-chart` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).
  - [ ] O `BarChart` está no arquivo "Vega" do Figma como conjunto com as seis variantes de orientação e modo, cores ligadas às variáveis, descrição com o pacote e a pasta, uma linha `em dia` no mapa e a entrada no retrato (RF-25).
- **Rótulos:** SPEC-007, julgamento
- **Estimativa:** julgamento
- **Bloqueada por:** TASK-05

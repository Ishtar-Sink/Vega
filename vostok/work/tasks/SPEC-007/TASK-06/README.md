# TASK-06: Sparkline e StatCard

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-007
- **Status:** pending
- **Onda:** 3
- **Dependências:** TASK-03, TASK-04

## Arquivos

- [Execução](execucao.md): o que ler, mudar e os passos.
- [Verificação](verificacao.md): baseline, comandos e evidências.
- [Critérios](criterios.md): quando a tarefa está concluída.
- [Resumo executivo](executivo.md)
- [Detalhes técnicos](tecnico.md)
- [Registro](registro.md): etapas da execução e histórico de ajustes.

## Card

- **Título:** Sparkline e StatCard
- **Tipo:** historia
- **Descrição:** Componentes `Sparkline` e `StatCard`, com variação por ícone e texto, no código e no Figma.
- **Critérios de aceite:**
  - [ ] O cartão de número mostra o rótulo e o valor formatado e, com variação, um ícone e a palavra da direção: alta e queda com o valor, estável sem número (RF-14, CT-14, RN-04).
  - [ ] A variação nunca depende só da cor: usa a cor de texto suave, sem as cores de estado (RN-04).
  - [ ] Com a tendência, o cartão mostra a linha de tendência, sem eixos, com o último valor marcado e um nome que resume a direção e o último valor (RF-14, RF-15, CT-14).
  - [ ] A linha de tendência usa a cor da posição escolhida, ocupa a largura do contêiner e não deforma o ponto final (RF-15, RF-07).
  - [ ] Cartão e linha aceitam `formatValue`, `formatDelta` e `labels`, e nenhum dos dois tem parada de Tab (RF-21, RF-19).
  - [ ] Cartão e linha passam no axe, repassam as props nativas e o `ref`, não têm animação e o texto usa só os tokens de texto (RNF-05, RNF-06, RNF-08).
  - [ ] As pastas do cartão e da linha passam no TypeScript, no ESLint e no Prettier, sem cor nem medida literal e sem arquivo de produção acima de 200 linhas (RNF-04, [project/code-style-02], [project/code-style-08]).
  - [ ] Sparkline e StatCard estão na seção "Gráficos" do arquivo "Vega" no Figma, como componentes simples com a descrição do pacote e da pasta, sem valor solto, com linha `em dia` no mapa e entrada no retrato (RF-25).
- **Rótulos:** SPEC-007, padrao
- **Estimativa:** padrao
- **Bloqueada por:** TASK-03, TASK-04

# TASK-09: DonutChart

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

- **Título:** DonutChart
- **Tipo:** historia
- **Descrição:** Rosca com até seis fatias, "Outros", total no centro e setas entre as fatias (parte da rosca do CT-18), no código e no Figma.
- **Critérios de aceite:**
  - [ ] Com nove categorias, a rosca desenha seis fatias nas cores da posição de cada uma na lista, mais uma fatia "Outros" em cor neutra com a soma das demais, e mostra o total no centro (RF-11, CT-11).
  - [ ] As setas ← e → percorrem as fatias com uma só parada de Tab, cada fatia tem nome com a categoria e o valor, e o foco ou o mouse abre a dica com eles (RF-17, RF-19, CT-18).
  - [ ] Uma fatia abaixo de 1% do total aparece com largura mínima visível e entra na dica (CB-06).
  - [ ] Uma fatia escondida sai da rosca e do total do centro, e as demais mantêm a cor (RF-11, RN-01).
  - [ ] A rosca acompanha a largura do contêiner, não desenha nada com largura zero, aceita `labels` e `formatValue`, repassa as props nativas e o `ref`, e passa no axe (RF-20, RF-21, CB-04, RNF-05).
  - [ ] O texto do centro usa o token de texto, nunca a cor de uma fatia, e o movimento usa só os tokens de duração e para com movimento reduzido (RNF-06, RNF-08).
  - [ ] A pasta `src/donut-chart` passa no TypeScript, no ESLint e no Prettier, não tem cor literal e nenhum arquivo de produção passa de 200 linhas (RNF-04, [project/code-style-01], [project/code-style-08]).
  - [ ] O DonutChart está no arquivo "Vega" do Figma como componente simples, com as cores ligadas às variáveis, a descrição com o pacote e a pasta, a linha `em dia` no mapa e a entrada no retrato (RF-25).
- **Rótulos:** SPEC-007, padrao
- **Estimativa:** padrao
- **Bloqueada por:** TASK-05

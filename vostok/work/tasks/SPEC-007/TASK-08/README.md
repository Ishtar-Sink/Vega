# TASK-08: LineChart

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

- **Título:** LineChart
- **Tipo:** historia
- **Descrição:** Linha, área e área empilhada com linha-guia, "Outros" somado por categoria e intervalo regular sem ligar horas vazias, no código e no Figma.
- **Critérios de aceite:**
  - [ ] O gráfico desenha linha, área e área empilhada, com uma linha e, nas áreas, um preenchimento por série na cor dela (RF-10, CT-10).
  - [ ] Ao passar o mouse, a linha-guia vertical vai ao x mais próximo e a dica mostra esse x com o valor de cada série; ao sair, as duas somem (RF-10, CT-10).
  - [ ] Com dez séries, oito aparecem coloridas e as duas últimas viram uma linha "Outros", na cor neutra de borda, com os valores somados em cada x (RF-08, CT-08).
  - [ ] Numa hora sem dado, o eixo mantém o intervalo regular e a linha e a área se interrompem, sem ligar as horas vizinhas (CB-09).
  - [ ] O gráfico tem uma só parada de Tab; as setas, Home e End percorrem os pontos por x e por série, cada ponto tem nome com série, x e valor, e o foco abre a dica (RF-19).
  - [ ] Fora de um `ChartFrame`, o gráfico não desenha legenda e, com duas séries ou mais, avisa no console em desenvolvimento; esconder uma série não muda a cor das outras (RF-07, RF-18).
  - [ ] O gráfico passa no axe, acompanha a largura do contêiner, repassa as props nativas e o `ref`, anima só com os tokens de movimento, para a animação com movimento reduzido e nunca pinta texto com a cor de uma série (RNF-04, RNF-05, RNF-06, RNF-08).
  - [ ] A pasta `src/line-chart` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).
  - [ ] O `LineChart` está no arquivo "Vega" do Figma como conjunto com as três variantes, cores ligadas às variáveis, descrição com o pacote e a pasta, uma linha `em dia` no mapa e a entrada no retrato (RF-25).
- **Rótulos:** SPEC-007, padrao
- **Estimativa:** padrao
- **Bloqueada por:** TASK-05

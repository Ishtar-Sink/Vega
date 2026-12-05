# TASK-10: ScatterChart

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

- **Título:** ScatterChart
- **Tipo:** historia
- **Descrição:** Dispersão de uma ou mais séries em dois eixos numéricos, com os pontos excedentes unidos em "Outros", no código e no Figma.
- **Critérios de aceite:**
  - [ ] Com duas séries, cada ponto fica na posição dada pelas escalas dos dois eixos e na cor da sua série (RF-12, CT-12).
  - [ ] Com dez séries, os pontos das oito primeiras têm as oito cores e os das excedentes ficam em "Outros", na cor neutra (RF-08, CT-08).
  - [ ] As setas percorrem os pontos em ordem de x com uma só parada de Tab, cada ponto tem nome com a série e os valores, e o foco ou o mouse abre a dica (RF-17, RF-19).
  - [ ] Esconder uma série tira os pontos dela sem mudar a cor das demais (RN-01).
  - [ ] A dispersão acompanha a largura do contêiner, não desenha nada com largura zero, aceita `labels` e `formatValue`, repassa as props nativas e o `ref`, e passa no axe (RF-20, RF-21, CB-04, RNF-05).
  - [ ] Os rótulos dos eixos usam os tokens de texto, nunca a cor de uma série, e o movimento usa só os tokens de duração e para com movimento reduzido (RNF-06, RNF-08).
  - [ ] A pasta `src/scatter-chart` passa no TypeScript, no ESLint e no Prettier, não tem cor literal e nenhum arquivo de produção passa de 200 linhas (RNF-04, [project/code-style-01], [project/code-style-08]).
  - [ ] O ScatterChart está no arquivo "Vega" do Figma como componente simples, com as cores ligadas às variáveis, a descrição com o pacote e a pasta, a linha `em dia` no mapa e a entrada no retrato (RF-25).
- **Rótulos:** SPEC-007, padrao
- **Estimativa:** padrao
- **Bloqueada por:** TASK-05

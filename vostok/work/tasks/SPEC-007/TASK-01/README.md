# TASK-01: Tokens e API de tema

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-007
- **Status:** done
- **Onda:** 1
- **Dependências:** -

## Arquivos

- [Execução](execucao.md): o que ler, mudar e os passos.
- [Verificação](verificacao.md): baseline, comandos e evidências.
- [Critérios](criterios.md): quando a tarefa está concluída.
- [Resumo executivo](executivo.md)
- [Detalhes técnicos](tecnico.md)
- [Registro](registro.md): etapas da execução e histórico de ajustes.

## Card

- **Título:** Tokens e API de tema
- **Tipo:** historia
- **Descrição:** Tokens `chart1` a `chart8` nos dois temas, espelho CSS, paleta inteira ou ausente na API de tema e exceção nas regras de tema.
- **Critérios de aceite:**
  - [x] O tema claro tem as oito cores de gráfico na ordem violeta, laranja, ciano, amarelo, rosa, verde, azul e vermelho, com os valores da spec (RF-01, CT-01).
  - [x] O tema escuro tem as oito cores provisórias na mesma ordem de matizes, com o comentário de provisória logo acima delas no código (RF-02, CT-02).
  - [x] O CSS declara `--chart-1` a `--chart-8` sob o seletor de cada tema, com os mesmos valores do código, e o teste de espelho continua passando (RF-03, CT-03).
  - [x] Um tema próprio sem as cores de gráfico compila e é aceito, e o tipo recusa tanto a paleta pela metade quanto a falta de outro token, como `primary` (RF-04, CT-04, CB-07).
  - [x] As cores de gráfico podem ser trocadas por variável CSS em tempo de execução nos dois temas, e as regras do tema registram a exceção da paleta e a sobrescrita das `--chart-*` (RF-06).
  - [x] As checagens de contraste e os testes existentes do tema continuam passando, sem as cores de gráfico nas checagens (RF-04).
  - [x] A pasta `src/theme` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção alterado passa de 200 linhas ([project/code-style-01], [project/code-style-08]).
- **Rótulos:** SPEC-007, padrao
- **Estimativa:** padrao
- **Bloqueada por:** -

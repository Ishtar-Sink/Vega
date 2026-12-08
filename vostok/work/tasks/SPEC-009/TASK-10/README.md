# TASK-10: Coluna do quadro

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-009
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

- **Título:** Coluna do quadro
- **Tipo:** historia
- **Descrição:** O componente `BoardColumn`, com ponto de tom, contagem opcional e texto de vazio, no código e no Figma.
- **Critérios de aceite:**
  - [x] A coluna do quadro mostra o título, que também a nomeia para leitor de tela, o ponto de tom, a contagem e os cartões recebidos (RF-09, CT-09).
  - [x] Sem cartões, a coluna mostra "Nenhuma", com o texto trocável (RF-09, CT-09, FA-02).
  - [x] Sem contagem informada, a contagem não aparece; com zero, aparece o 0 (RF-09, CT-09).
  - [x] Sem tom, o ponto é neutro; cada tom tem a própria cor, e o título continua sendo a pista principal (RF-09, CT-09, RN-04).
  - [x] A coluna passa no axe, repassa as props nativas e o `ref` e usa só tokens nos estilos (RNF-01, RNF-02).
  - [x] A pasta `src/board-column` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).
- **Rótulos:** SPEC-009, padrao
- **Estimativa:** padrao
- **Bloqueada por:** -

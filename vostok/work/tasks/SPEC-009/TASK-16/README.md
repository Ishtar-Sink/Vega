# TASK-16: Exportações e versão 0.5.0

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-009
- **Status:** pending
- **Onda:** 2
- **Dependências:** TASK-01, TASK-02, TASK-03, TASK-04, TASK-05, TASK-06, TASK-07, TASK-08, TASK-09, TASK-10, TASK-11, TASK-12, TASK-13

## Arquivos

- [Execução](execucao.md): o que ler, mudar e os passos.
- [Verificação](verificacao.md): baseline, comandos e evidências.
- [Critérios](criterios.md): quando a tarefa está concluída.
- [Resumo executivo](executivo.md)
- [Detalhes técnicos](tecnico.md)
- [Registro](registro.md): etapas da execução e histórico de ajustes.

## Card

- **Título:** Exportações e versão 0.5.0
- **Tipo:** tarefa
- **Descrição:** O índice exporta os componentes, os ícones e os tipos novos, e o README, o CHANGELOG e o `package.json` registram a versão 0.5.0.
- **Critérios de aceite:**
  - [ ] O pacote exporta a tabela de dados, a lista de rótulo e valor, a coluna e o cartão do quadro, a faixa de contagem, a navegação anterior e próxima, os ícones de arquivo e de quadro e os tipos das props, e nenhuma função interna das pastas novas (RF-23, CT-23).
  - [ ] O índice continua com até 200 linhas e passa no TypeScript, no ESLint e no Prettier, e a suíte inteira e o lint do projeto passam (RF-23).
  - [ ] A versão é a 0.5.0, sem nenhuma dependência de execução nova em relação à 0.4.0 (RF-24, RNF-03).
  - [ ] O CHANGELOG tem a entrada da 0.5.0 com os quatro grupos, os componentes, os ícones e os tipos novos, a fonte mono e as variantes novas do botão, da barra de progresso, do cartão de número, das abas e do menu lateral (RF-24, CT-24).
  - [ ] O README traz a fonte mono, as variantes novas na tabela de componentes, o grupo Dados e quadro, os 38 ícones e a seção com o exemplo dos seis componentes, e só importa nomes que o pacote tem (RF-24, CT-24).
- **Rótulos:** SPEC-009, padrao
- **Estimativa:** padrao
- **Bloqueada por:** TASK-01, TASK-02, TASK-03, TASK-04, TASK-05, TASK-06, TASK-07, TASK-08, TASK-09, TASK-10, TASK-11, TASK-12, TASK-13

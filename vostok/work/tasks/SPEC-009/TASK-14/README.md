# TASK-14: Barra superior e cabeçalho no Figma

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-009
- **Status:** pending
- **Onda:** 2
- **Dependências:** TASK-05

## Arquivos

- [Execução](execucao.md): o que ler, mudar e os passos.
- [Verificação](verificacao.md): baseline, comandos e evidências.
- [Critérios](criterios.md): quando a tarefa está concluída.
- [Resumo executivo](executivo.md)
- [Detalhes técnicos](tecnico.md)
- [Registro](registro.md): etapas da execução e histórico de ajustes.

## Card

- **Título:** Barra superior e cabeçalho no Figma
- **Tipo:** tarefa
- **Descrição:** O Topbar do Figma ganha o slot do fim e o título configurável, e o PageHeader ganha o voltar opcional e até 3 ações, reutilizando o espaço reservado da TASK-05.
- **Critérios de aceite:**
  - [ ] O Topbar do Figma tem o título configurável por propriedade e um slot no fim, com o espaço reservado único, onde o indicador de conexão cabe sem sobrepor o título nem o meio da barra (RF-16, CT-16).
  - [ ] O PageHeader do Figma tem o voltar opcional e até 3 ações, cada uma ligada por uma propriedade e com um botão trocável; ligar o voltar e 2 ações mostra os dois botões nas ações (RF-17, CT-17).
  - [ ] Os dois componentes ficam sem valor solto, e as propriedades que já existiam continuam (RNF-05).
  - [ ] O retrato registra as assinaturas novas do Topbar, do PageHeader e do AppShell, e o mapa cita os dois na lista dos componentes com slot (RF-21).
- **Rótulos:** SPEC-009, padrao
- **Estimativa:** padrao
- **Bloqueada por:** TASK-05

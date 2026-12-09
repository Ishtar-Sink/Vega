# TASK-14: Barra superior e cabeçalho no Figma

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-009
- **Status:** cancelled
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
  - [ ] Os componentes que já existiam no Figma ficam iguais ao código: o botão com a variante de perigo e o ícone, a barra de progresso com tom e formato compacto, o cartão de número em destaque, as abas com 6 abas, aba ativa e pílula, a Sidebar com 8 itens e rodapé, o estilo de texto mono e os ícones de arquivo e de quadro, tudo sem valor solto (RF-01, RF-02, RF-03, RF-04, RF-05, RF-13, RF-15, RF-18, RF-25, CT-13, CT-15, CT-18, RNF-05).
  - [ ] Os seis componentes novos do painel (tabela, lista de rótulo e valor, coluna e cartão do quadro, faixa de contagem e navegação) estão na seção do lote 6, com as propriedades em português e as cores e os espaços ligados a variáveis (RF-21, RNF-05).
  - [ ] Os slots usam o espaço reservado único: a Sidebar tem o slot entre os itens e o rodapé, o Topbar tem o título configurável e o slot do fim, onde o indicador de conexão cabe sem sobrepor nada, e o PageHeader tem o voltar opcional e até 3 ações com botão trocável (RF-16, RF-17, RF-26, CT-16, CT-17, CT-26).
  - [ ] O mapa `docs/figma.md` e o retrato `docs/figma-retrato.json` registram todos os componentes do lote, o estilo mono e a lista dos componentes com slot, inclusive as assinaturas novas dos que contêm um botão (RF-21).
- **Rótulos:** SPEC-009, padrao
- **Estimativa:** padrao
- **Bloqueada por:** TASK-05

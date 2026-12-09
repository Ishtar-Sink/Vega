# TASK-17: Troca dos componentes locais do piloto

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-009
- **Status:** cancelled
- **Onda:** 4
- **Dependências:** TASK-01, TASK-02, TASK-03, TASK-04, TASK-05, TASK-06, TASK-07, TASK-08, TASK-09, TASK-10, TASK-11, TASK-12, TASK-13, TASK-14, TASK-15

## Arquivos

- [Execução](execucao.md): o que ler, mudar e os passos.
- [Verificação](verificacao.md): baseline, comandos e evidências.
- [Critérios](criterios.md): quando a tarefa está concluída.
- [Resumo executivo](executivo.md)
- [Detalhes técnicos](tecnico.md)
- [Registro](registro.md): etapas da execução e histórico de ajustes.

## Card

- **Título:** Troca dos componentes locais do piloto
- **Tipo:** tarefa
- **Descrição:** A section Vostok troca os componentes locais pelas instâncias da Vega, e a conferência do retrato fecha sem diferenças.
- **Critérios de aceite:**
  - [ ] Nas dez telas do piloto do Vostok no Figma, nenhum componente local trocado continua em uso, e cada tela usa a Sidebar, a Topbar, o PageHeader e os componentes da Vega da tabela de troca (RF-22, CT-22).
  - [ ] No frame dos componentes locais só ficam os cinco blocos próprios do fluxo do Vostok, e o mapa registra a troca e os nós dos que ficam (RF-21, RF-22, CT-22).
  - [ ] Os slots do Figma recebem o conteúdo do Vostok: o grupo "Em andamento" na Sidebar, o status de conexão no fim da Topbar e o cartão de spec em andamento no Card, sem o espaço reservado aparecendo em nenhuma tela (RF-16, RF-19, RF-26, CT-16, CT-19, CT-26).
  - [ ] As telas montam sem estilo sobrescrito à mão e sem cor, raio, espaço ou texto fora de variável e de estilo, inclusive o botão de cancelar no tom de perigo (RF-15, RF-17, RF-18, RNF-05, CA-04).
  - [ ] Os componentes criados ou alterados na versão e o espaço reservado dos slots batem com o mapa e com o retrato, sem diferenças (RF-21, CT-21).
- **Rótulos:** SPEC-009, padrao
- **Estimativa:** padrao
- **Bloqueada por:** TASK-01, TASK-02, TASK-03, TASK-04, TASK-05, TASK-06, TASK-07, TASK-08, TASK-09, TASK-10, TASK-11, TASK-12, TASK-13, TASK-14, TASK-15

# TASK-04: Criar as variáveis de raio e espaço

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-005
- **Status:** done
- **Onda:** 2
- **Dependências:** TASK-01

## Arquivos

- [Execução](execucao.md): o que ler, mudar e os passos.
- [Verificação](verificacao.md): baseline, comandos e evidências.
- [Critérios](criterios.md): quando a tarefa está concluída.
- [Resumo executivo](executivo.md)
- [Detalhes técnicos](tecnico.md)
- [Registro](registro.md): etapas da execução e histórico de ajustes.

## Card

- **Título:** Criar as variáveis de raio e espaço
- **Tipo:** tarefa
- **Descrição:** Cria as variáveis `radius/*`, `space/*` da escala e os múltiplos extras de `--space` levantados nos CSS de `src/`.
- **Critérios de aceite:**
  - [x] Cada raio do tema tem uma variável no Figma com o mesmo valor em px, com o nome `radius/<chave>` (RF-03, CT-03).
  - [x] Cada passo da escala de espaço tem uma variável `space/<passo>` com o passo vezes 4 px (RF-03, CT-03).
  - [x] Todo múltiplo de espaço usado nos estilos dos componentes e fora da escala, inclusive frações e negativos, tem variável com o valor múltiplo vezes 4 px (RF-22, CT-21).
  - [x] A coleção não tem variável de raio ou espaço que o código não usa, e os valores são os mesmos em todos os modos (RF-03, RF-22).
  - [x] Nenhum arquivo do código mudou (RF-03).
- **Rótulos:** SPEC-005, mecanica
- **Estimativa:** mecanica
- **Bloqueada por:** TASK-01

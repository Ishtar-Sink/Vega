# TASK-05: Criar os estilos de texto e de sombra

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

- **Título:** Criar os estilos de texto e de sombra
- **Tipo:** tarefa
- **Descrição:** Cria os 40 estilos de texto em Outfit e Inter e os estilos de efeito `shadow-sm`, `shadow-md` e `shadow-lg`, parando se uma fonte faltar.
- **Critérios de aceite:**
  - [x] O arquivo tem os 40 estilos de texto da matriz da spec, cada um com a fonte, o peso, o tamanho e a altura de linha do código (RF-04, CT-04).
  - [x] O arquivo tem os estilos de sombra `shadow-sm`, `shadow-md` e `shadow-lg`, com as mesmas camadas do tema claro (RF-05, CT-04).
  - [x] Quando uma das fontes não está disponível no Figma, nenhum estilo é criado e o usuário é avisado antes (CB-05).
  - [x] Nenhum arquivo do código mudou (RF-04).
- **Rótulos:** SPEC-005, mecanica
- **Estimativa:** mecanica
- **Bloqueada por:** TASK-01

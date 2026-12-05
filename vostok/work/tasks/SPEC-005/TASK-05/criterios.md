### Concluída quando

- [x] O arquivo tem os 40 estilos de texto da matriz da spec, cada um com a fonte, o peso, o tamanho e a altura de linha do código (RF-04, CT-04).

  > Como comprovar: rodar a Verificação e ver `estilos_texto=40/40`, `faltando=0`, `diferentes=0` e `sobrando=0`.

- [x] O arquivo tem os estilos de sombra `shadow-sm`, `shadow-md` e `shadow-lg`, com as mesmas camadas do tema claro (RF-05, CT-04).

  > Como comprovar: rodar a Verificação e ver `estilos_sombra=3/3` e `sombras_diferentes=0`.

- [x] Quando uma das fontes não está disponível no Figma, nenhum estilo é criado e o usuário é avisado antes (CB-05).

  > Como comprovar: no registro da execução, o retorno do passo 4 sem `erro`; se ele tiver `erro: "fonte ausente"`, a tarefa parou com o aviso e `vostok/work/tasks/SPEC-005/figma/estilos.json` não existe.

- [x] Nenhum arquivo do código mudou (RF-04).

  > Como comprovar: rodar `git status --porcelain -- src` e ver a saída vazia.

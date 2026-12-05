### Concluída quando

- [x] Cada raio do tema tem uma variável no Figma com o mesmo valor em px, com o nome `radius/<chave>` (RF-03, CT-03).

  > Como comprovar: rodar a Verificação e ver `raios=5`, `faltando=0` e `diferentes=0`.

- [x] Cada passo da escala de espaço tem uma variável `space/<passo>` com o passo vezes 4 px (RF-03, CT-03).

  > Como comprovar: rodar a Verificação e ver `escala=8`, `faltando=0` e `diferentes=0`.

- [x] Todo múltiplo de espaço usado nos estilos dos componentes e fora da escala, inclusive frações e negativos, tem variável com o valor múltiplo vezes 4 px (RF-22, CT-21).

  > Como comprovar: rodar a Verificação e ver `multiplos_extras=` com o número de múltiplos achados nos CSS (30 com o código de hoje), `faltando=0` e `diferentes=0`.

- [x] A coleção não tem variável de raio ou espaço que o código não usa, e os valores são os mesmos em todos os modos (RF-03, RF-22).

  > Como comprovar: rodar a Verificação e ver `sobrando=0`; a linha `modos=` lista os modos conferidos.

- [x] Nenhum arquivo do código mudou (RF-03).

  > Como comprovar: rodar `git status --porcelain -- src` e ver a saída vazia.

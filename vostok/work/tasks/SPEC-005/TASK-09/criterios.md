### Concluída quando

- [x] A página "Telas de exemplo" tem uma tela de formulário e uma de listagem (RF-14, CT-10).

  > Como comprovar: rodar o bloco da Verificação e ver `pagina_errada=0` e `telas_faltando=0`; no print `telas-de-exemplo.png`, ver os dois frames.

- [x] Todo elemento das duas telas é uma instância de um componente da Vega do próprio arquivo, sem texto, forma ou cor solta (RF-14, CT-10).

  > Como comprovar: na saída da Verificação, ver `soltos=0`, `instancias_fora_do_codigo=0`, `instancias_de_fora_do_arquivo=0` e `unbound=0`.

- [x] O formulário usa os campos, o cabeçalho e os botões da biblioteca, e a listagem usa o cabeçalho, a barra de ferramentas, as abas, os cartões, os selos e o menu (RF-14).

  > Como comprovar: na saída da Verificação, ver `componentes_faltando=0` e as linhas `tela Formulário componentes=...` e `tela Listagem componentes=...` com os componentes.

- [x] As duas telas ficam legíveis, sem texto cortado nem elemento sobreposto (RF-14).

  > Como comprovar: abrir o print `telas-de-exemplo.png` e conferir o formulário e a listagem.

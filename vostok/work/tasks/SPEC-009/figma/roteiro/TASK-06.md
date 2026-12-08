# TASK-06: Fonte mono no tema

Parte do Figma movida para o lote da TASK-14 (copiada sem resumo do texto original da tarefa).

## Ler

- `docs/figma.md` (seções `## Componentes` e `## Do Figma para o código`)

## Mudar

- `docs/figma.md` (alterar): seção nova `## Estilos de texto`, com a linha do estilo `mono/sm` (RF-13).
- `vostok/work/tasks/SPEC-009/figma/mono-sm.json` (criar, e a pasta `figma/` se não existir): leitura de volta do estilo `mono/sm` no Figma, lida pela Verificação (RF-13, CT-13).

## Passos

5. Figma (ler): siga o passo 5 da TASK-01 (`vostok/work/tasks/SPEC-009/TASK-01/execucao.md`): skill `figma-use`, uma chamada `use_figma` por passo, página `0:1`; se o conector recusar por limite de chamadas, pare e devolva o bloqueio ao Coordenador. O arquivo tem os estilos de texto `display*`, `body/*` e `body-strong/*` (`body/sm` é Inter Regular 13) e nenhum estilo mono; não há variável de fonte.

6. Figma, estilo `mono/sm` (criar), com `use_figma`, num único script:
   ```js
   const estilos = await figma.getLocalTextStylesAsync();
   const base = estilos.find((x) => x.name === "body/sm");
   const fontes = await figma.listAvailableFontsAsync();
   const familia = ["JetBrains Mono", "IBM Plex Mono", "Fira Mono"].find((f) => fontes.some((x) => x.fontName.family === f && x.fontName.style === "Regular"));
   if (!base || !familia) return { erro: !base ? "sem body/sm" : "sem fonte mono" };
   await figma.loadFontAsync({ family: familia, style: "Regular" });
   const s = estilos.find((x) => x.name === "mono/sm") ?? figma.createTextStyle();
   s.name = "mono/sm";
   s.fontName = { family: familia, style: "Regular" };
   s.fontSize = base.fontSize;
   s.lineHeight = base.lineHeight;
   s.letterSpacing = base.letterSpacing;
   for (const [campo, v] of Object.entries(base.boundVariables ?? {})) {
     if (["fontSize", "lineHeight", "letterSpacing"].includes(campo)) s.setBoundVariable(campo, await figma.variables.getVariableByIdAsync(v.id));
   }
   s.description = "@ishtar-sink/vega · fonts.mono (--font-mono)\nsrc/theme/tokens.ts";
   return { id: s.id, familia };
   ```
   Confira: o script devolve `familia` com `Mono` no nome e nenhum `erro`.

7. `vostok/work/tasks/SPEC-009/figma/mono-sm.json` (criar): rode com `use_figma` o script abaixo e grave o objeto devolvido, sem edição, nesse caminho:
   ```js
   const s = (await figma.getLocalTextStylesAsync()).find((x) => x.name === "mono/sm");
   const base = (await figma.getLocalTextStylesAsync()).find((x) => x.name === "body/sm");
   return s ? { name: s.name, id: s.id, family: s.fontName.family, style: s.fontName.style, fontSize: s.fontSize, baseFontSize: base?.fontSize ?? null, description: s.description } : { name: null };
   ```
   Confira: `node -e 'const c = require("./vostok/work/tasks/SPEC-009/figma/mono-sm.json"); console.log(c.name, c.family, c.fontSize)'` imprime `mono/sm`, a família mono e `13`.

8. `docs/figma.md` (alterar): logo antes da linha `## Do Figma para o código`, acrescente a seção abaixo, trocando `<família>` pelo campo `family` de `mono-sm.json`; não mude as outras linhas.
   ```markdown
   ## Estilos de texto

   Os estilos de texto do Figma que espelham um token de fonte do código. Os estilos `display*`, `body/*` e `body-strong/*` usam as fontes Outfit e Inter, as mesmas do pacote.

   | Estilo | Fonte no Figma | Tamanho | Token no código |
   |---|---|---|---|
   | mono/sm | <família> Regular | 13 | `fonts.mono`, `--font-mono` |
   ```
   Rode `pnpm exec prettier --check docs/figma.md`; se ele recusar, rode `pnpm exec prettier --write docs/figma.md`. Confira: `grep -c '^| mono/sm | ' docs/figma.md` imprime `1`.

9. Verificação (rodar): rode o bloco inteiro; com alguma contagem maior que 0, corrija no Figma ou no mapa e repita os passos 7 e 8. Confira: código 0.

10. Evidência manual (gerar): no Figma, num frame temporário da página `0:1`, crie um texto `TASK-03 · SPEC-009` com o estilo `mono/sm`, tire `get_screenshot` dele, anexe a imagem como `mono-figma.png` e apague o frame. Confira: a imagem mostra o texto numa fonte de largura fixa.

## Verificação

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const LEITURA = "vostok/work/tasks/SPEC-009/figma/mono-sm.json";
const ler = (f) => (fs.existsSync(f) ? fs.readFileSync(f, "utf8") : "");
const n = { faltando: 0, fonte_sem_mono: 0, tamanho_diferente: 0, descricao_errada: 0, mapa_faltando: 0 };
const c = ler(LEITURA) ? JSON.parse(ler(LEITURA)) : null;
if (!c || c.name !== "mono/sm") { n.faltando++; console.log("faltando mono/sm"); }
else {
  if (!/mono/i.test(c.family ?? "") || c.style !== "Regular") { n.fonte_sem_mono++; console.log("fonte_sem_mono " + c.family + " " + c.style); }
  if (c.fontSize !== c.baseFontSize) { n.tamanho_diferente++; console.log("tamanho_diferente " + c.fontSize + " e body/sm " + c.baseFontSize); }
  if (!(c.description ?? "").includes("fonts.mono")) { n.descricao_errada++; console.log("descricao_errada mono/sm"); }
  console.log("estilo=" + c.name + " fonte=" + c.family + " tamanho=" + c.fontSize);
  const linha = ler("docs/figma.md").split("\n").find((l) => l.startsWith("| mono/sm |"));
  const cel = linha ? linha.split("|").slice(1, -1).map((x) => x.trim()) : [];
  if (cel[1] !== c.family + " Regular" || cel[2] !== String(c.fontSize) || !(cel[3] ?? "").includes("--font-mono")) { n.mapa_faltando++; console.log("mapa_faltando mono/sm"); }
}
for (const [k, v] of Object.entries(n)) console.log(k + "=" + v);
process.exit(Object.values(n).some((v) => v > 0) ? 1 : 0);
'
}
# evidência: figma-fonte-mono.txt
verificar_figma
```

Resultado esperado (parte do Figma): a checagem do Figma imprime `estilo=mono/sm`, `faltando=0`, `fonte_sem_mono=0`, `tamanho_diferente=0`, `descricao_errada=0` e `mapa_faltando=0`.

Na Verificação da tarefa, `docs/figma.md` também saía do comando `pnpm exec prettier --check src/theme docs/figma.md`; o lote da TASK-14 o confere.

## Evidências

- `figma-fonte-mono.txt` (automática, da verificação)
  - Título: Estilo de texto mono/sm no Figma e no mapa
  - Mostra: o arquivo "Vega" do Figma tem o estilo de texto mono/sm, numa fonte mono, no mesmo tamanho do texto pequeno, e o mapa registra o estilo com o token do código.
  - Cobre: RF-13, CT-13
  - Onde olhar: no fim do log, a linha `estilo=` e as linhas de contagem.
  - Trecho: `estilo=mono/sm`, `faltando=0`, `fonte_sem_mono=0`, `tamanho_diferente=0` e `mapa_faltando=0`.
  - Falha: se aparecer `faltando=1`, o estilo não foi lido de volta; se aparecer `fonte_sem_mono=1`, o estilo usa uma fonte proporcional; se aparecer `mapa_faltando=1`, o mapa não registra o estilo.
  - Como: compara a leitura de volta do estilo no Figma com o estilo `body/sm` e com a seção `## Estilos de texto` de `docs/figma.md`.
- `mono-figma.png` (manual): print de um texto com o estilo `mono/sm` no arquivo "Vega", tirado com `get_screenshot` e anexado pelo agente.
  - Título: Estilo mono/sm aplicado num texto no Figma
  - Mostra: um ID escrito com o estilo de texto mono/sm no Figma, numa fonte de largura fixa.
  - Cobre: RF-13, CT-13
  - Onde olhar: o texto do print, comparado com as linhas mono do print `fonte-mono-360.png`.
  - Trecho: o texto `TASK-03 · SPEC-009` com letras de largura fixa.
  - Falha: o texto na fonte Inter ou num tamanho maior que o do texto pequeno.

## Concluída quando

- [ ] O arquivo "Vega" do Figma tem o estilo de texto `mono/sm` numa fonte mono, no tamanho do texto pequeno, registrado em `docs/figma.md` (RF-13, CT-13).

  > Como comprovar: em `figma-fonte-mono.txt`, ver `estilo=mono/sm`, `fonte_sem_mono=0`, `tamanho_diferente=0` e `mapa_faltando=0`; abrir `mono-figma.png` e ver o texto em largura fixa.

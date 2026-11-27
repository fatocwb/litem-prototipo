# CLAUDE.md · LiTem protótipo (branch v2)

Instruções para o Claude (e para quem mais mexer neste repositório).

## O que é

Protótipo navegável do **LiTem** (licitações conferidas item a item), um SaaS para o *fornecedor*
(a empresa que vende ao governo; *distribuidor* = quem vende ao fornecedor).

- **Branch `v2`** (esta): as telas refeitas do zero com o **Molde UI**, porque o visual da v1 ficou
  aglomerado. A v2 é só a **maquete das telas**: o app de verdade será feito depois em **Laravel + Blade**.
- **Branch `main`** (desde 27/11/2026): a versão **publicada**, o que o litem.picowebdesign.com mostra.
  Recebe a `v2` só quando o Fábio aprovar.
- **Branch `v1-backup`**: a v1 (Flex UI), guardada. Não mexer nela.
- O dono do projeto é iniciante (HTML, CSS, JS, PHP). Explique de forma simples e comente o código em português.

## Regras

1. **A pasta `../shuffle-dashboard-uis` é SÓ LEITURA.** Lá ficam o Molde UI, a Flowind, os catálogos e o
   tema. Daqui só se **lê e copia** para este projeto; nunca editar, criar, apagar, rodar script, `npm`
   ou `git` de escrita lá. Isso é garantido em `.claude/settings.json` (ver "Proteção" abaixo).
   Atualizar a cópia local de lá (`git pull`) é com o Fábio.
2. **Trabalhar na branch `v2`.** Publicar = juntar a `v2` na `main`, só com o aprovo do Fábio.
   A v1 fica na branch `v1-backup`.
3. **Base técnica:** Astro mínimo + Tailwind 4 + tema `src/styles/temas/artemis.css` (cópia do Molde UI)
   + Alpine.js + ApexCharts + troca claro/escuro.
4. **Manter:** `src/data/` (editais reais e catálogo de exemplo), `ferramentas/`, `docs/` e as lições
   do `UX-MESTRE.md`.
5. **Componentes só do catálogo.** Escolher pelo `catalogo-molde-ui.md` ou pelo `catalogo-flowind.md`
   (na raiz de `../shuffle-dashboard-uis`), abrir o código só do escolhido, copiar para cá com um
   comentário de origem `<!-- molde-ui: ID -->` e seguir o `padrao-artemis.md`
   (`../shuffle-dashboard-uis/.claude/skills/harmonizar-artemis/padrao-artemis.md`).
   **Não criar componente novo sem avisar o Fábio antes.** Se o catálogo não tiver a peça, perguntar.
6. **Preparado para o Laravel** (não instalar o Laravel agora):
   - componentes **só exibem dados** (recebem por props; nada de cálculo, filtro ou regra de negócio dentro);
   - dados de exemplo em **JSON no formato das tabelas futuras** (ver "Dados");
   - interação **só com Alpine.js**;
   - endereços: `/editais`, `/editais/[id]`, `/catalogo`, `/configuracoes` (`/` redireciona para `/editais/`);
   - componentes em **HTML simples (Tailwind + Alpine)**, fáceis de passar para Blade (ver "Do Astro para o Blade").
7. **`conversa-claude.md`** (na raiz) é a conversa com o Claude do projeto: ele escreve o PEDIDO
   (briefing) de cada etapa; ao terminar a etapa, escrever lá uma mensagem **FEITO**, fazer commit e push.
   Regras do arquivo: só acrescentar no fim, nunca apagar nem reescrever a mensagem do outro;
   `git pull` antes de escrever, commit + push depois; cabeçalho `### DD/MM · Claude Code → Projeto · TIPO`
   (PEDIDO · PERGUNTA · FEITO · DECISÃO); marcar ✓ nas "Pendências abertas" quando resolver.
   Decisão fechada de código sai de lá e vem para este CLAUDE.md (as de produto vão para
   "Decisões do projeto", no projeto do Claude).
8. **O que deu certo na tela vai para o `UX-MESTRE.md`** (decisão + motivo; nunca apagar: marcar
   "substituída" e dizer por quê).
9. **Sem dados sensíveis na página** (o link pode ser público): preços de distribuidores não entram aqui.
10. **Orçamento mínimo:** nada de serviço pago. Hospedagem: Cloudflare Workers com arquivos estáticos,
    configurado no `wrangler.jsonc` (não apagar).

## Convenções do Molde UI (resumo)

- **Tokens, nunca cor fixa:** `primary-*` (destaque), `gray-*` (neutro do tema), `success/warning/danger/info-*`,
  `rounded-btn/-input/-card/-badge`, `shadow-card/-popover/-modal`, `font-display`.
  Não trocar por `indigo-500`, `rounded-md` etc.: é o que permite trocar a "roupa" num arquivo só.
- **Composição (padrão Artemis):** botão médio `py-2 px-4 text-sm font-medium`; pequeno `py-2 px-3 text-xs font-medium`;
  campo `py-2 px-3 text-sm`; cartão `p-6`; título de página `text-2xl font-bold`; leitura e células `text-sm`;
  metadados `text-xs`; selo `py-1 px-2 text-xs font-medium rounded-badge`; item de menu `py-3 text-sm font-medium`.
- **Escuro por classe** (`<html class="dark">`), o claro é o padrão. Todo componente do catálogo já traz o `dark:`.
- **Gráficos (ApexCharts):** séries nesta ordem: 1ª `#6366f1` (vira o primary), 2ª rosa `#ec4899`, 3ª ciano `#0891b2`.
  Verde, laranja, vermelho e azul são cores de status, não de série. No `<script>` do componente:
  `import ApexCharts from "apexcharts";`. Para redesenhar ao trocar o tema, ouvir o evento
  `window` `tema-trocado` (disparado pelo botão claro/escuro em `src/scripts/app.js`).
- **Imagens do catálogo:** copiar a pasta da origem (`core-assets/artemis-assets/` etc.) para `public/`
  e usar caminho absoluto (`/artemis-assets/...`).

## Componentes do catálogo já usados

| Peça do LiTem | Componente (ID no catálogo) | Onde |
|---|---|---|
| Moldura: menu lateral e topo no celular | `vertical-artemis-02` (Molde UI › dashboard › navigation › vertical) | `src/components/moldura/Moldura.astro` |
| Botão claro/escuro | `navbar-flowbite-01`, só o `#theme-toggle` (Flowind › dashboard › navigation › navbar) | dentro da moldura, ao lado do logo |
| Tema | `temas/artemis.css` | `src/styles/temas/artemis.css` |

O que foi adaptado em cada um está no comentário do topo do arquivo.

## Dados

- **Já existentes (manter):** os editais da v1 são **reais** (API do PNCP, Centro-Oeste, consulta de
  16/11/2026, guardados em `ferramentas/pncp/`). A conferência é **simulada** (`ferramentas/gerar_demo.py`,
  catálogo de exemplo com a marca fictícia **TesteTech**). `gerar_demo.py` regrava `src/data/geral.json`,
  `src/data/catalogo-exemplo.json` e os `src/data/editais/pncp-*.json`. Barra do Garças-MT (PE SRP 30/2026)
  é o caso analisado à mão; `exemplo-lote` é fictício (faixa "Exemplo fictício").
- **Para as telas da v2:** os dados que as telas mostram ficam em JSON **no formato das tabelas futuras do
  Laravel**: `src/data/tabelas/<tabela>.json`, cada arquivo = uma lista de linhas, com `id`, colunas em
  `snake_case` e chaves estrangeiras `<tabela>_id` (como o Eloquent vai devolver). A página lê o JSON e
  passa para os componentes por props; o componente não sabe de onde veio o dado.

## Do Astro para o Blade

| Astro | Blade |
|---|---|
| `src/layouts/App.astro` | `resources/views/layouts/app.blade.php` |
| `src/components/<pasta>/X.astro` | `resources/views/components/x.blade.php` (`<x-x />`) |
| props (`const { edital } = Astro.props`) | `@props(['edital'])` |
| `{edital.objeto}` | `{{ $edital->objeto }}` |
| `{lista.map((i) => (...))}` | `@foreach ($lista as $i) ... @endforeach` |
| `{cond && (...)}` | `@if ($cond) ... @endif` |
| `<slot />` | `{{ $slot }}` |
| item marcado do menu (`ativo`) | `request()->is('editais*')` |
| `src/scripts/app.js` | `resources/js/app.js` (o mesmo Alpine) |
| `src/styles/global.css` + `temas/` | `resources/css/app.css` + `resources/css/temas/` |
| `src/data/tabelas/*.json` | tabelas do banco (migrations + seeders) |

Por isso: atributos do Alpine **por extenso** (`x-on:click`, `x-bind:class`; o Blade confunde `@click` e
`:class`), nada de componentes de framework (React/Vue), nada de JavaScript além do Alpine.

## Proteção da pasta do Molde UI

- `.claude/settings.json`: permite **ler** `../shuffle-dashboard-uis` e **nega** Edit/Write lá.
- `.claude/hooks/proteger-shuffle.mjs`: porteiro que roda antes de cada Bash/PowerShell/Edit/Write e barra
  comandos que gravariam lá (`>`, `rm`, `mv`, `cp` para lá, `sed -i`, `git` de escrita, `npm`, `node`...).
  Ler (`cat`, `grep`, `git log`) e copiar de lá para cá continuam liberados.
- Teste: `node .claude/hooks/testar-proteger-shuffle.mjs` (39 casos).

## Como rodar

```bash
npm install
npm run dev      # abre em http://localhost:4321
npm run build    # gera a pasta dist/ (é o que o Cloudflare publica, via wrangler.jsonc)
```

## Estrutura

```txt
src/
  layouts/App.astro              casca: <head>, tema, fonte DM Sans, Alpine e a moldura
  components/moldura/Moldura.astro  menu lateral (vertical-artemis-02) + botão claro/escuro
  pages/index.astro              página inicial (por enquanto só a moldura)
  scripts/app.js                 Alpine.js e a troca de tema (= resources/js/app.js do Laravel)
  scripts/formatar.ts            dinheiro, datas e "faltam X dias" (da v1)
  styles/global.css              Tailwind 4 + tema + modo escuro por classe
  styles/temas/artemis.css       tema do Molde UI (cópia, não editar aqui sem motivo)
  data/                          editais reais, catálogo de exemplo e loaders da v1 (manter)
ferramentas/                     scripts que geram os dados de demonstração (PNCP)
docs/                            wireframe do Miro (PDF e SVG)
.claude/                         permissões, porteiro do Molde UI e configuração do navegador
```

## Tecnologia

- Astro 6, Tailwind CSS 4 (`@tailwindcss/vite`), Alpine.js 3, ApexCharts.
- O `vite` fica fixo na versão 7 no `package.json`: sem isso o `@tailwindcss/vite` baixa o Vite 8 e o build quebra.
- `astro.config.mjs` › `optimizeDeps.include`: prepara Alpine e ApexCharts ao ligar o `npm run dev`
  (sem isso aparecem erros 504 "Outdated Optimize Dep" no console na primeira visita).
- Tailwind 3 → 4 (se copiar algo antigo): `shadow-sm`→`shadow-xs`, `shadow`→`shadow-sm`, `rounded`→`rounded-sm`,
  `outline-none`→`outline-hidden`. Os componentes do catálogo já estão em Tailwind 4.
- `localStorage` só para conveniências do navegador (ex.: tema escolhido), sempre com `try/catch`.

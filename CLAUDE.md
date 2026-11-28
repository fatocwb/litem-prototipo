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

## Escopo da v2 (pedido do Fábio, 27/11/2026)

Refazer **todas as telas que existiam na v1**, na ordem do PEDIDO de 27/11 no `conversa-claude.md`.
As telas 3 a 9 foram feitas de uma vez, sem revisão entre elas (pedido do Fábio de 27/11), com um commit
por tela e um FEITO só. **Todas feitas; esperando a revisão** (nenhum link interno dá "página não encontrada").

1. Editais (`/editais/`) ✓
2. Detalhe do edital (`/editais/[id]/`), para **todos** os editais da lista ✓
3. Meu Catálogo (`/catalogo/`) ✓
4. Família do catálogo (`/catalogo/[familia]/`) ✓
5. Importar catálogo (`/catalogo/importar/`) ✓
6. Primeiro acesso (`/primeiro-acesso/`) ✓
7. Configurações (`/configuracoes/`) ✓
8. Prévias "Em breve": Inteligência de Mercado (`/mercado/`, V1.1), Minhas Propostas (`/propostas/`, V2),
   Montar proposta (`/propostas/montar/`, V2) e Documentos (`/documentos/`, V2) ✓ (o menu abre cada uma)
9. Página não encontrada (`/404`) ✓

**O que** cada tela mostra: a v1 na branch `v1-backup` (`git show v1-backup:src/pages/...`) e o wireframe
em `docs/miro-wireframe/`. **Como** ela fica: o Molde UI e as regras de montagem do `UX-MESTRE.md`.
Não copiar o visual da v1: ele é o que ficou aglomerado.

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
   - endereços: os da lista em "Escopo da v2" (`/` redireciona para `/editais/`);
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
| Título da página | `page-heading-artemis-01` (Molde UI › dashboard › navigation › page-heading) | `src/components/comum/TituloPagina.astro` |
| Aviso de protótipo (uma vez, no topo) | `alerts-tailwind-03`, tom info (Flowind › dashboard › announcements › alerts) | `src/components/comum/AvisoPrototipo.astro` |
| Abas da página Editais | `tabs-tailwind-02` (Flowind › dashboard › navigation › tabs) | `src/components/editais/AbasEditais.astro` |
| Filtro de região e setores | `section-heading-tailwind-03`, sem título e sem busca (Flowind › dashboard › navigation › section-heading) | `src/components/editais/FiltroRegiao.astro` |
| **Linha de edital** (peça própria, autorizada em 24/11) | a partir de `lists-tailwind-01` (Flowind › dashboard › data › lists) | `src/components/editais/LinhaEdital.astro` |
| Paginação | `pagination-trizzle-03` (Molde UI › dashboard › data › pagination) | `src/components/comum/Paginacao.astro` |
| Estado vazio | `states-dashy-01`, com a imagem `empty2.svg` (Molde UI › dashboard › data › states) | `src/components/comum/Vazio.astro` |
| **Legenda de resultado** (peça própria autorizada) "7 ✓ · 1 ◐" | (sem base: só texto) | `src/components/comum/LegendaResultado.astro` |
| Cores dos resultados (selo e ícone) | tokens do tema, num lugar só | `src/components/comum/tons.ts` |
| Título do detalhe (voltar, título, dados, ações) | `page-heading-tailwind-01` (Flowind › dashboard › navigation › page-heading) | `src/components/comum/TituloDetalhe.astro` |
| Aviso "mudou desde a sua última visita" | `alerts-tailwind-01`, tom warning (Flowind › dashboard › announcements › alerts) | `src/components/edital/AvisoMudanca.astro` |
| Resultado do edital (selo + "Você pode disputar…") | `section-heading-tailwind-01` (Flowind › dashboard › navigation › section-heading) | `src/components/edital/ResultadoEdital.astro` |
| Dados da disputa | `description-lists-tailwind-02` (Flowind › dashboard › data › description-lists) | `src/components/comum/ListaDados.astro` |
| Tabela de itens (no celular, lista: um cartão por item) | `tables-tailwind-02` (Flowind › dashboard › data › tables); abaixo de `md`, `lists-tailwind-01` | `src/components/edital/TabelaItens.astro` |
| Gaveta da conferência do item | `drawers-tailwind-02` (Flowind › dashboard › announcements › drawers) | `src/components/comum/Gaveta.astro` |
| **Conferência requisito a requisito** (peça própria autorizada; também os pontos de atenção) | a partir de `description-lists-tailwind-03` | `src/components/edital/ConferenciaRequisitos.astro` |
| Janela "Completar agora" e "Analisar profundamente" | `modals-tailwind-01` (Flowind › dashboard › announcements › modals) | `src/components/comum/Modal.astro` |
| Abas das partes da análise (Barra do Garças) | `tabs-tailwind-02` (o mesmo das abas de Editais) | `src/components/comum/AbasPagina.astro` |
| "O que o edital diz" (Resumo) | `description-lists-tailwind-03` | `src/components/edital/ListaResumo.astro` |
| Pedidos de cotação | `inputs-dashy-01` + `inputs-dashy-08` (Molde UI › dashboard › data › inputs) + `lists-tailwind-01` | `src/components/edital/PedidosCotacao.astro` |
| Controle de respostas | `stats-artemis-06` (Molde UI › dashboard › stats › stats) + `inputs-dashy-01` + `lists-tailwind-01` | `src/components/edital/ControleRespostas.astro` |
| Números em cartões | `stats-artemis-06` | `src/components/comum/Numeros.astro` |
| Família na página Meu Catálogo | `heading-03` (Molde UI › dashboard › cards › heading) + `tables-tailwind-02` | `src/components/catalogo/FamiliaResumo.astro` |
| Produtos da família ("completar", disponibilidade) | `tables-tailwind-02` | `src/components/catalogo/TabelaProdutos.astro` |
| Indicador de passos | `steps-tailwind-01` (Flowind › dashboard › navigation › steps) | `src/components/comum/Passos.astro` |
| Enviar a planilha | área de envio do `forms-tailwind-01` (Flowind › dashboard › data › forms) | `src/components/catalogo/EnviarArquivo.astro` |
| Escolha em cartões (rádio) | `inputs-tailwind-01` (Flowind › dashboard › data › inputs) | `src/components/comum/OpcoesCartao.astro` |
| Conferir as colunas da planilha | `tables-tailwind-02` | `src/components/catalogo/TabelaColunas.astro` |
| Resumo da importação | `lists-tailwind-01` | `src/components/catalogo/ResumoImportacao.astro` |
| Aviso com tom (sucesso ou atenção) | `alerts-tailwind-01` | `src/components/comum/Alerta.astro` |
| Chave liga/desliga | `inputs-dashy-08` (Molde UI › dashboard › data › inputs) | `src/components/comum/Chave.astro` |
| Escolher estados | `inputs-dashy-09` | `src/components/comum/EscolherEstados.astro` |
| Equipe e convites | `settings-molde-02` (Molde UI › dashboard › pages › settings) | `src/components/configuracoes/Equipe.astro` |
| Prévia "Em breve" | `states-dashy-01` + `general-tables-artemis-01` | `src/components/comum/EmBreve.astro` |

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
  - Nomes de tabela em português e no plural; valores fixos (enums) em minúsculas e sem acento
    (`compativeis`, `ok`, `por_item`). Desenho das tabelas: PEDIDO de 27/11 no `conversa-claude.md`.
  - **`ferramentas/gerar_tabelas.mjs`** (`node ferramentas/gerar_tabelas.mjs`) regrava as tabelas a partir
    dos JSON da v1 e da resposta do PNCP. Gera `empresas`, `editais`, `triagens` (Tela 1) e `produtos`,
    `itens`, `conferencias`, `requisitos`, `analises_profundas`, `resumos`, `achados`, `pedidos_cotacao`
    (Tela 2), `familias`, `campos_minimos` (Telas 3 e 4), `importacoes`, `importacao_colunas`,
    `importacao_linhas` (Tela 5), `usuarios`, `empresa_usuario`, `convites` (Telas 6 e 7) e
    `funcoes_futuras` (Tela 8). Não editar os JSON à mão: mudar o script e rodar de novo.
  - Colunas a mais (além do PEDIDO de 27/11): `triagens.distancia_km` (sede da empresa até a cidade do edital,
    para o filtro "Até 100 km"; coordenadas aproximadas, em linha reta); `empresas.analises_mes_usadas/_limite`,
    `atende_em` (`cidade`, `raio_50`, `raio_100`, `estado`, `estados`, `brasil`) e `atende_ufs`;
    `editais.numero`, `registro_precos` e `esclarecimento_ate`; `produtos.familia_id`, `nome`, `processador`, `descricao`,
    `disponibilidade` e as medidas (`ram_gb`, `ssd_gb`, `nucleos`, `tela_pol`, `taxa_hz`, `ppm`,
    `garantias_meses`); `itens.numero_tr`, `participacao`, `atencoes` e `critico`; `achados.numero`,
    `prioridade` e `o_que_fazer`. Colunas com lista (`garantias_meses`, `atencoes`, `numeros_itens`,
    `perguntas`) viram JSON no banco (`$casts = ['x' => 'array']`).
  - **`itens_seus` = ✓ + ◐ + ⚠** (o que a empresa pode disputar; DECISÃO de 27/11). O ✗ fica só no detalhe.
  - **"Ficha X% completa"** (`src/scripts/catalogo.ts`): cada campo mínimo do tipo pesa 1 + `campos_minimos.itens_que_pedem`
    (em quantos itens dos editais o campo aparece pedido). Campo vazio que a família pede aparece como "completar".
  - Pessoas e e-mails fictícios, no domínio reservado `.example` (`ana@testetech.example`).
  - Planilha-modelo para baixar: `public/modelo-catalogo.csv` (separador ";", com BOM para o Excel abrir os acentos).
  - Requisito a requisito: a v1 só guardou o resultado de cada item; o script refaz a conferência de cada
    requisito com as mesmas regras do `gerar_demo.py` (e avisa se algum item der diferente da v1).
  - O que é simulado no script: a empresa (TesteTech, Cuiabá-MT), os editais já abertos (`visto_em`),
    "mudou desde a visita", a análise profunda (só Barra do Garças), os resumos dos editais da triagem,
    a conferência e a cota de análises (12 de 30).
- **"Hoje" do protótipo:** as páginas usam 16/11/2026 06:10 (dia da consulta ao PNCP) para contar
  "abre em X dias"; senão todos os editais apareceriam como "já abriu". Fica em `HOJE_PROTOTIPO`
  (`src/scripts/formatar.ts`). No Laravel: `now()`.
- **A página faz o papel do controller:** escolhe as linhas, junta as tabelas e formata os textos
  (`src/scripts/formatar.ts`; ícones e textos dos resultados em `src/scripts/resultado.ts`, iguais na lista
  e no detalhe); o componente recebe tudo pronto.
- **O que fica no navegador** (`localStorage`, sempre com `try/catch`): o tema, "Seus dados" dos pedidos de
  cotação, o controle de respostas de Barra do Garças e o clique em "Quero ser avisado" (no Laravel, os três
  últimos viram tabelas; o do aviso, `interesses`). O resto (o "Completar agora", o "completar" do catálogo,
  a disponibilidade, a importação, o primeiro acesso e as configurações) vale só até recarregar a página.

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
| `src/pages/editais/[id].astro` (`getStaticPaths`, uma página por edital) | `Route::get('/editais/{edital}', [EditalController::class, 'show'])` |

**Gaveta do item no Laravel:** no protótipo, a conferência de todos os itens já vem no HTML da página do edital
(Barra do Garças fica com 520 a 700 KB, o que serve aqui). No Laravel, carregar a gaveta só ao abrir o item
(uma rota que devolve o pedaço da gaveta, ex.: `GET /editais/{edital}/itens/{item}`).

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
  components/comum/              peças de qualquer tela (títulos, avisos, abas, passos, números, lista de
                                 dados, gaveta, janela, chave, opções em cartões, estados, paginação,
                                 vazio, "Em breve", legenda de resultado e as cores em tons.ts)
  components/editais/            peças da página Editais (abas, filtro, linha de edital)
  components/edital/             peças da página do edital (resultado, tabela de itens, conferência,
                                 resumo, pedidos de cotação, controle de respostas)
  components/catalogo/           peças do catálogo (família, produtos, envio, colunas, resumo da importação)
  components/configuracoes/      equipe e convites
  pages/editais/index.astro      Tela 1 · Editais (/ redireciona para cá: astro.config.mjs › redirects)
  pages/editais/[id].astro       Tela 2 · Detalhe do edital (uma página por edital: /editais/11/)
  pages/catalogo/                Telas 3, 4 e 5 · Meu Catálogo, família ([familia].astro) e importar
  pages/primeiro-acesso.astro    Tela 6 · Primeiro acesso
  pages/configuracoes.astro      Tela 7 · Configurações
  pages/mercado.astro, propostas/, documentos.astro   Tela 8 · prévias "Em breve"
  pages/404.astro                Tela 9 · Página não encontrada
  scripts/app.js                 Alpine.js de todas as telas (= resources/js/app.js)
  scripts/formatar.ts            dinheiro, datas, "abre em X dias", "faltam X dias" e o "hoje" do protótipo
  scripts/resultado.ts           ícones, cores e textos dos resultados (lista e detalhe falam igual)
  scripts/catalogo.ts            ficha do produto e editais em que ele atende
  scripts/regiao.ts              opções de "Onde você atende?" e a lista de estados
  data/tabelas/                  dados das telas da v2, no formato das tabelas do Laravel (gerados)
  styles/global.css              Tailwind 4 + tema + modo escuro por classe
  styles/temas/artemis.css       tema do Molde UI (cópia, não editar aqui sem motivo)
  data/                          editais reais, catálogo de exemplo e loaders da v1 (manter)
ferramentas/                     scripts que geram os dados de demonstração (PNCP) e as tabelas da v2
public/dashy-assets/             imagem do estado vazio (cópia do Molde UI)
public/modelo-catalogo.csv       planilha-modelo do catálogo (botão "Baixar planilha-modelo")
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

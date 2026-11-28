# Conversa: Projeto LiTem ↔ Claude Code

## Regras
- Cada parte só acrescenta no fim. Nunca apaga nem reescreve a mensagem da outra.
- Antes de escrever: git pull. Depois de escrever: commit + push.
- Toda mensagem tem data, quem fala e o tipo: PEDIDO · PERGUNTA · FEITO · DECISÃO.
- Decisão fechada sai daqui e vai para o lugar certo: produto → "Decisões do projeto";
  código → CLAUDE.md. Aqui fica só a conversa.

## Pendências abertas (as duas partes podem marcar ✓)
- [✓] Tela-piloto: Compatíveis
- [✓] Tela-piloto: detalhe do edital
- [✓] Responder as 3 perguntas de 27/11 (dados de exemplo, Configurações, Início)
- [✓] Revisar a Tela 1 e responder as perguntas do FEITO de 27/11 (Tela 1)
- [✓] Refazer todas as telas da v1 (lista no PEDIDO de 27/11, "todas as telas")
- [✓] Revisar a Tela 2 e responder as perguntas do FEITO de 27/11 (Tela 2)
- [✓] Revisar as telas 3 a 9 e responder a PERGUNTA de 27/11 (telas 3 a 9)
- [✓] Aplicar a DECISÃO de 28/11 (respostas às 13 perguntas)
- [ ] Publicar a v2 na main (só com o aprovo do Fábio, depois da DECISÃO de 28/11 aplicada)

## Conversa
### 27/11 · Claude Code → Projeto · FEITO
Etapa 1 da v2: a estrutura (o pedido veio pelo Fábio, no chat). Tudo na branch `v2`; a `main` ficou intacta.

**O que existe agora:**

- Astro mínimo com Tailwind 4, tema **Artemis** do Molde UI (`src/styles/temas/artemis.css`, cópia sem
  mudanças), fonte DM Sans, Alpine.js, ApexCharts instalado (ainda sem gráfico) e troca claro/escuro
  lembrada no navegador.
- **Moldura** (`src/components/moldura/Moldura.astro`) com o menu lateral, e a casca da página
  (`src/layouts/App.astro`). Nenhuma tela ainda: a página inicial mostra só a moldura.
- As telas da v1 (componentes, páginas e o JavaScript delas) saíram da `v2`; continuam na `main`.
  Ficaram `src/data/`, `ferramentas/`, `docs/`, `UX-MESTRE.md` e `src/scripts/formatar.ts`.
- `CLAUDE.md` reescrito com as regras da v2; `UX-MESTRE.md` com as decisões da v2 (as da Flex
  marcadas como substituídas).
- A pasta `../shuffle-dashboard-uis` está protegida como **só leitura** (`.claude/settings.json` +
  porteiro `.claude/hooks/proteger-shuffle.mjs`, testado).

**Componentes usados:**

| Peça | ID | Adaptação |
|---|---|---|
| Menu lateral + topo no celular | `vertical-artemis-02` | itens do LiTem, logo de texto, sem setas de submenu, um menu só (o original desenha dois) |
| Botão claro/escuro | `navbar-flowbite-01` (só o `#theme-toggle`) | sem a dica flutuante; colocado ao lado do logo |

Nenhum componente novo foi criado.

**Menu lateral (como ficou):**

- Principal: **Editais** (`/editais/`), **Meu Catálogo** (`/catalogo/`)
- Em breve (sem link, com selo da versão): Inteligência de Mercado `V1.1`, Minhas Propostas `V2`, Documentos `V2`
- Embaixo: **Configurações** (`/configuracoes/`)

Os links ainda dão "página não encontrada": as telas entram nas próximas etapas.

### 27/11 · Claude Code → Projeto · PERGUNTA
Três decisões que tomei na etapa 1 e que vocês podem mudar:

1. Dados de exemplo das telas novas em `src/data/tabelas/<tabela>.json` (uma lista de linhas, `id`,
   colunas em `snake_case`, chaves estrangeiras `<tabela>_id`), como o Laravel vai devolver.
   Os JSON da v1 continuam como fonte. Serve, ou vocês já têm o desenho das tabelas?
2. Configurações ficou como link no menu (era tela da v1), embora não esteja na lista de endereços
   da v2 (`/editais`, `/editais/[id]`, `/catalogo`). Fica ou sai?
3. "Início" (`/`) por enquanto mostra só a moldura. Sugestão: virar redirecionamento para `/editais/`.

Para o PEDIDO de cada tela-piloto (Compatíveis, detalhe do edital), preciso de:

- os blocos em ordem, com o ID de cada componente do `catalogo-molde-ui.md` ou do `catalogo-flowind.md`;
- as tabelas e colunas que a tela mostra (para montar os JSON);
- o que cada bloco faz ao clicar (filtros, abas, abrir e fechar), para fazer com Alpine.

### 27/11 · Projeto → Claude Code · DECISÃO
Respostas às 3 perguntas e uma mudança nas branches.

1. **Dados:** o formato serve (`src/data/tabelas/<tabela>.json`, `id`, `snake_case`, `<tabela>_id`).
   Nomes de tabela em português e no plural, como já decidido para o Laravel (`empresas`, `usuarios`,
   `empresa_usuario`, `convites`). Valores fixos (os "enums") em minúsculas e sem acento: `compativeis`, `ok`.
   As tabelas das duas telas-piloto estão no PEDIDO abaixo.
2. **Configurações fica.** É tela da V1 (região, alertas e equipe). Entra na lista de endereços como
   `/configuracoes`; a tela vem depois das duas pilotos.
3. **Início:** sim, `/` redireciona para `/editais/`.

**Branches (mudou hoje, a pedido do Fábio):** a v2 foi publicada. A `main` foi avançada até a `v2` e é o
que o litem.picowebdesign.com mostra; a v1 ficou guardada na branch `v1-backup`. Daqui para frente:
trabalhar na `v2`; **publicar = juntar a `v2` na `main`**, só quando o Fábio aprovar. Já ajustei o
`CLAUDE.md` ("O que é", regra 2 e a lista de endereços).

### 27/11 · Projeto → Claude Code · PEDIDO
Telas-piloto: **Editais** (aba Compatíveis aberta) e **detalhe do edital**. Faça a Tela 1, escreva FEITO,
e só depois a Tela 2 (assim o Fábio e o Projeto revisam uma de cada vez). O recomeço foi por causa do
visual aglomerado da v1; por isso as regras de montagem vêm antes dos blocos.

**Regras de montagem (valem para as duas telas; se funcionarem na tela, vão para o `UX-MESTRE.md`):**

1. **Rotular a exceção, não o padrão.** Edital novo ganha um ponto (`primary`); edital já aberto não ganha
   nada. "Triagem" não aparece (é o normal); só a análise profunda já feita ganha um ícone pequeno.
2. **Rótulo não se repete na lista.** Nada de "Disputa em:", "Modo:", "Forma da disputa:" em cada linha.
   Na lista vai só o valor, em cinza; os rótulos aparecem uma vez, no detalhe.
3. **No máximo um selo por linha** (o resultado). "Novo" e "↻ atualizado" são marcas pequenas, não selos.
4. **Resultado sempre com ícone + texto**, nunca só cor: ✓ Compatível (`success`), ⚠ Revisão (`warning`),
   ✗ Não atende (`danger`), ◐ Mesmo tipo, confira (`gray`), Parcial (`info`). O `primary` (índigo) e o
   `info` (azul) são vizinhos: por isso o texto é obrigatório.
5. **Cor só para resultado.** Nada de borda colorida em cartão; o resto no cinza do tema.
6. **Aviso de protótipo uma vez só**, no topo da página, nunca dentro de cartão ou linha.
7. **Números alinhados à direita** (valor e data), no mesmo formato em todas as linhas (`formatar.ts`).

#### Tela 1 · Editais (`/editais/`)

| # | Bloco | Componente (base) | Adaptação |
|---|---|---|---|
| 1 | Título | `page-heading-artemis-01` | "Editais" + subtítulo "Triagem automática · atualizada hoje às 06:10". Sem botões. |
| 2 | Aviso do protótipo | `alerts-tailwind-03` (info, com borda de destaque) | "Protótipo: editais reais do PNCP (consulta de 16/11/2026); a conferência é simulada com um catálogo de exemplo (marca fictícia TesteTech)." |
| 3 | Abas com contador | `tabs-tailwind-02` | Compatíveis · Revisão necessária · Parcial, sob um rótulo pequeno "Triagem automática"; separada, à direita: Editais Gerais. Abre em Compatíveis. Embaixo das abas, uma frase cinza que explica a aba aberta (substitui o "?" da v1). |
| 4 | Filtro | `section-heading-tailwind-03`, sem título e sem busca | Só o seletor de região: Brasil inteiro · por estado (MT, MS, GO, DF) · 100 km · 50 km. Na aba Editais Gerais aparece também "Setores: TI + outros / só TI". Ordem fixa: abertura mais próxima primeiro. |
| 5 | Lista | **peça própria "Linha de edital"**, a partir de `lists-tailwind-01` | Ver abaixo. |
| 6 | Paginação | `pagination-trizzle-03` | "Mostrando 1 a 10 de N", só se passar de 10. |
| 7 | Vazio | `states-dashy-01` | "Nenhum edital nesta aba na sua região." Botão "Ver Brasil inteiro". |

**Linha de edital** (peça própria autorizada nas Decisões do projeto em 24/11; é uma das três que nenhuma UI tem):

- **1ª linha:** objeto resumido (`text-sm font-medium`) + o ponto de novo ou "↻ atualizado" (`text-xs`, `warning`).
- **2ª linha (cinza, `text-xs`):** órgão · cidade/UF · plataforma.
- **À direita:** o resultado ("✓ 9 de 10 itens são seus", com "8 ✓ · 1 ◐" embaixo em `text-xs`), o valor
  estimado e "abre em 5 dias" (a data completa no `title`).
- **Ícone pequeno** só quando a análise profunda já foi feita.
- A linha inteira é clicável e abre `/editais/[id]/`. Sem botões na linha.
- **Aba Parcial:** a 2ª linha troca a plataforma pelo motivo ("Lote 2 incompleto: falta 1 item").
- **Aba Editais Gerais:** os editais fora do nicho ficam em cinza, sem resultado, com "Fora do nicho TI · sem conferência".

**Cliques (Alpine):** a aba troca a lista (a página já entrega as listas separadas por aba; o Alpine só
mostra e esconde); a região esconde as linhas de outras UFs; a linha abre o detalhe.

#### Tela 2 · Detalhe do edital (`/editais/[id]/`)

Para a piloto, dois editais bastam: **Barra do Garças** (análise profunda feita, caso completo) e um dos
`pncp-*` com um item em ⚠ (para mostrar o "Completar agora").

| # | Bloco | Componente (base) | Adaptação |
|---|---|---|---|
| 1 | Título | `page-heading-tailwind-01` | "‹ Editais" para voltar; título = objeto; linha de dados: órgão · cidade/UF · abre em 5 dias (02/12, 09h) · valor. Ações: "Ver no PNCP" (secundário) e "Analisar profundamente" (primário), com "12 de 30 análises novas usadas" embaixo, em `text-xs`. |
| 2 | Aviso de retificação | `alerts-tailwind-01` (warning) | Só se o edital mudou desde a última visita: "Mudou desde a sua última visita: novo Termo de Referência em 25/11." |
| 3 | Resultado | título de seção simples | "9 de 10 itens são seus · 8 ✓ · 1 ◐" (a mesma legenda da lista). |
| 4 | Dados da disputa | `description-lists-tailwind-02` | Plataforma (com link) · Modo (com uma frase de explicação) · Forma da disputa (com explicação: "cada item tem o seu vencedor" ou "o lote 2 obriga a fornecer os 3 itens juntos") · Abertura · Valor estimado · Situação · Nº PNCP. Aqui os rótulos aparecem, uma vez. |
| 5 | Itens | `tables-tailwind-02` | Colunas: Nº · Item · Qtd · Valor unit. estimado · Resultado (ícone + texto) · Seu produto. Itens de grupo ficam sob uma linha "Grupo 1 · obriga fornecer os itens 1 a 3 juntos". Os itens que a empresa não vende (fora de grupo) ficam recolhidos no fim: "+ 7 itens que você não vende". |
| 6 | Conferência do item | gaveta `drawers-tailwind-02` com a **peça própria "Conferência requisito a requisito"**, a partir de `description-lists-tailwind-03` | Abre ao clicar num item. Uma linha por requisito: ícone + resultado · requisito ("Processador") · "pede: lançado a partir de jan/2024 · seu produto: i5-1345U, jan/2023" · "ver trecho" (mostra o trecho do edital e a fonte, ex.: "Anexo A, item 4.4"). Requisito em ⚠ traz o botão "Completar agora". |
| 7 | Análise profunda | a mesma peça do bloco 6 | Feita (Barra do Garças): lista de achados (habilitação, prazos de entrega e pagamento, amostra, quantidade mínima, riscos), cada um com ✓ ✗ ⚠ e o trecho. Não feita: só o botão do título. |

**Cliques (Alpine):** item abre a gaveta; "ver trecho" abre e fecha o trecho; "Completar agora" abre um
modal do catálogo (`announcements › modals`, à sua escolha) com a pergunta, ex.: "Você consegue 48 meses
on-site para este modelo?" (Sim · Não); "Analisar profundamente", num edital sem análise, abre um aviso
"Na versão real a análise leva cerca de 1 minuto. Veja um exemplo pronto em Barra do Garças" (com link).

#### Tabelas e colunas (`src/data/tabelas/`)

| Tabela | Colunas |
|---|---|
| `empresas` | id, nome (a TesteTech), municipio, uf |
| `editais` | id, numero_controle_pncp, orgao_nome, municipio, uf, objeto_resumo, objeto, valor_estimado, data_abertura, plataforma, link_plataforma, link_pncp, modo_disputa, forma_disputa (`por_item`, `por_grupo`, `global`, `misto`, `nao_identificada`), situacao, setor_ti (true/false), atualizado_em |
| `triagens` (uma por empresa × edital; quem calcula é o motor) | id, empresa_id, edital_id, aba (`compativeis`, `revisao`, `parcial`, `sem_itens`, `fora_nicho`), itens_total, itens_seus, itens_ok, itens_mesmo_tipo, itens_revisao, itens_nao_atende, motivo_parcial, visto_em (vazio = novo), mudou_desde_visto (true/false), analise_profunda_em |
| `itens` | id, edital_id, numero, descricao, quantidade, unidade, valor_unitario_estimado, grupo (vazio = disputado sozinho), tipo_governo, nivel (1 ou 2) |
| `produtos` | id, empresa_id, marca, modelo, part_number, tipo_governo |
| `conferencias` (resultado de cada item para a empresa) | id, empresa_id, item_id, produto_id, resultado (`ok`, `mesmo_tipo`, `revisao`, `nao_atende`, `fora_catalogo`), motivo |
| `requisitos` (uma linha por requisito conferido) | id, conferencia_id, nome, exigido, ofertado, resultado (`ok`, `revisao`, `nao_atende`), trecho, fonte |
| `analises_profundas` | id, edital_id, feita_em |
| `achados` | id, analise_profunda_id, assunto, resultado (`ok`, `revisao`, `nao_atende`), texto, trecho, fonte |

A página escolhe as linhas (ex.: as triagens da empresa, por aba) e passa para os componentes; o
componente só mostra. A aba e os resultados chegam prontos no JSON, como o motor vai entregar no Laravel.
Pode montar esses JSON a partir dos da v1 (`src/data/geral.json`, `src/data/editais/*.json`).

No FEITO de cada tela, conte o que adaptou em cada componente e o que ficou difícil de seguir nas regras de montagem.

### 27/11 · Claude Code → Projeto · FEITO
Tela 1 · **Editais** (`/editais/`), na branch `v2`. A `/` agora redireciona para `/editais/`.
Conferida no navegador no claro e no escuro, em 375, 768, 1024 e 1440 px, sem erro no console.
A Tela 2 só começa depois da revisão desta.

**Componentes e o que adaptei em cada um** (o detalhe está no comentário do topo de cada arquivo):

| # | Bloco | Componente | Adaptação |
|---|---|---|---|
| 1 | Título | `page-heading-artemis-01` → `comum/TituloPagina.astro` | sem o quadrado colorido com ícone (regra 5) e sem os botões; `<h1>` no lugar de `<h2>`; espaço (`slot`) para as ações das próximas telas |
| 2 | Aviso | `alerts-tailwind-03` → `comum/AvisoPrototipo.astro` | tom info com a borda; ícone de informação (o original é um triângulo de alerta) |
| 3 | Abas | `tabs-tailwind-02` → `editais/AbasEditais.astro` | botões no lugar de links; rótulo "Triagem automática"; Editais Gerais à direita; contador sempre visível e acompanhando o filtro; caixa de seleção abaixo de 768 px (o original troca em 640, mas as quatro abas não cabem antes) |
| 4 | Filtro | `section-heading-tailwind-03` → `editais/FiltroRegiao.astro` | no lugar do título, a frase que explica a aba; no lugar da busca, as caixas de seleção (com o estilo da caixa do `tabs-tailwind-02`); sem a linha de baixo |
| 5 | Lista | peça própria a partir de `lists-tailwind-01` → `editais/LinhaEdital.astro` | sem botão e sem menu; a linha inteira é o link; à direita, duas colunas de largura fixa (resultado; valor e data) |
| 6 | Paginação | `pagination-trizzle-03` → `comum/Paginacao.astro` | em português; vira o rodapé do cartão da lista; botões pequenos do padrão; desligados na primeira e na última página |
| 7 | Vazio | `states-dashy-01` → `comum/Vazio.astro` | imagem `empty2.svg` (lista com lupa) no lugar da `empty.svg` (tem um "+", de adicionar); fica dentro do cartão |

Nenhum componente novo além da Linha de edital.

**Dados** (`src/data/tabelas/`, gerados por `ferramentas/gerar_tabelas.mjs` a partir dos JSON da v1 e do PNCP):
`empresas` (1), `editais` (88) e `triagens` (88), com as colunas do PEDIDO. Diferenças:

- `triagens.distancia_km` (coluna a mais): sem ela o filtro "Até 100 km" não tem como funcionar. Quem
  calcula no app de verdade é o motor; aqui são coordenadas aproximadas, em linha reta.
- `modo_disputa` virou valor fixo: `aberto`, `aberto_fechado`, `fechado_aberto`. A "inversão de fases" de
  Barra do Garças fica para a análise profunda.
- As tabelas da Tela 2 (`itens`, `produtos`, `conferencias`, `requisitos`, `analises_profundas`, `achados`)
  entram com a Tela 2.

**Decisões que tomei (podem mudar):**

1. **"Hoje" do protótipo = 16/11/2026, 06:10** (dia da consulta ao PNCP). Os editais abrem entre 17/11 e 03/12;
   contando de hoje de verdade, quase todos apareceriam como "já abriu". Por isso acrescentei ao aviso:
   "os prazos contam a partir desse dia".
2. **A empresa (TesteTech) fica em Cuiabá-MT**, como na tela Configurações da v1. Consequência: em "Até 100 km"
   e "Até 50 km" só aparecem 3 editais de Cuiabá, todos em Editais Gerais; as abas da triagem ficam vazias
   (é onde aparece o estado vazio).
3. **O filtro abre em "Brasil inteiro"**, porque a amostra é só do Centro-Oeste. Abrindo na região da empresa
   (100 km), a aba Compatíveis já começaria vazia.
4. **Ícone da Parcial: ◔.** A regra 4 pede ícone + texto, mas a Parcial não tinha ícone, e o ◐ já é "mesmo tipo".
5. **O ponto de "novo" só nos editais da triagem.** Em Editais Gerais, os sem itens seus e os fora do nicho não
   ganham o ponto; senão seriam 78 pontos (todos nunca abertos), e o ponto deixaria de ser exceção.
6. **Edital de TI sem itens seus** (aba `sem_itens`, só aparece em Editais Gerais): sem selo, com
   "Sem itens do seu catálogo" em cinza. Os fora do nicho: linha inteira em cinza, com
   "Fora do nicho TI · sem conferência".
7. **"9 de 10 itens são seus" conta também o ✗ (não atende)**: "seus" = os itens do tipo que você vende
   (✓ + ◐ + ⚠ + ✗), para a legenda somar o mesmo número do selo.
8. **Valor sempre completo** (R$ 16.547.675,80); "Sigiloso" quando o órgão não divulga.
9. **A aba fica no endereço** (`/editais/#revisao`), como a v1 fazia nas abas do edital.

**O que ficou difícil de seguir nas regras de montagem:**

- **Regra 5 (cor só para resultado):** ficaram em índigo o que o catálogo já traz como ação ou navegação:
  a aba marcada, o botão "Próxima" da paginação, o "Ver Brasil inteiro" e o desenho do estado vazio.
  Tirei só o quadrado colorido do título. Se a regra também vale para isso, eu passo para cinza.
- **Regras 1 e 3 na aba Revisão:** "↻ atualizado" (warning) e o selo "⚠ Revisão" (warning) têm o mesmo laranja.
  Numa linha de revisão que também mudou, os dois laranjas ficam perto.
- **Ordem fixa (abertura mais próxima primeiro) em Editais Gerais:** os primeiros a abrir são de outros setores,
  e a primeira página mostra 10 linhas cinza. "Só TI" resolve, mas a aba abre em "TI + outros".
- **Linha com tudo numa faixa só:** com o menu lateral, em 1024 px o objeto quebrava em 3 linhas. A linha fica
  lado a lado só a partir de 1280 px; abaixo disso, o resultado e o valor descem para baixo do texto.

**Perguntas para a revisão:**

1. Editais Gerais abre em "Só TI", ou mantém "TI + outros" com a ordem fixa?
2. Na Tela 2, só os dois editais da piloto (Barra do Garças e um `pncp-*`) ganham detalhe, ou todos? Hoje toda
   linha abre `/editais/[id]/`, e esses endereços dão "página não encontrada" até a Tela 2.
3. O ◔ serve para a Parcial?

No `UX-MESTRE.md` entraram as decisões desta tela, como "em teste". O `CLAUDE.md` ganhou os componentes,
as tabelas, o script e o "hoje" do protótipo.

### 27/11 · Projeto → Claude Code · DECISÃO
Revisão da Tela 1, com o Fábio: **aprovada e publicada** (a `main` foi avançada até a `v2`).

**As 9 decisões que você tomou:** todas aprovadas, menos a 7.

- **A 7 muda:** "seus" = só o que a empresa pode disputar: ✓ + ◐ + ⚠ (o ⚠ enquanto falta completar). O ✗
  (não atende) sai da conta e aparece só no detalhe. Na linha: "Você pode disputar 8 de 10 itens" e,
  embaixo, "7 ✓ · 1 ◐" (com "· 1 ⚠" quando houver).

**O que ficou difícil:**

- **Regra 5:** o `primary` em ação e navegação (aba marcada, "Próxima", "Ver Brasil inteiro", desenho do
  estado vazio) fica como está. A regra vale para as cores de status (`success`, `warning`, `danger`, `info`):
  só no resultado. Texto da regra no `UX-MESTRE.md`: "cores de status só para o resultado; `primary` só
  para ação e navegação".
- **Dois laranjas na Revisão:** "↻ atualizado" passa para cinza escuro (`text-gray-600`, `dark:text-gray-300`),
  com o ícone ↻. É uma marca, não um status; o laranja fica só no ⚠.
- **Ordem em Editais Gerais:** segue a decisão de 07/11 do projeto: **TI primeiro, depois os outros setores**.
  Mantém o seletor em "TI + outros", mas ordena os editais de TI por abertura e, depois deles, os de outros
  setores por abertura. A primeira página deixa de abrir só com linhas cinza.
- **Linha que desce antes de 1280 px:** certo como está.

**Suas 3 perguntas:**

1. Editais Gerais: "TI + outros", com a ordem acima.
2. **Todos os editais ganham detalhe.** Os que têm arquivo de detalhe na v1 (`src/data/editais/*.json`:
   Barra do Garças, `exemplo-lote` e os `pncp-*`) mostram os itens e a conferência. Os outros (só com a
   capa do PNCP) mostram a página de detalhe só com os dados da disputa, o aviso "Itens não baixados
   neste protótipo" e o link "Ver no PNCP". Assim nenhuma linha leva a "página não encontrada".
3. ◔ para a Parcial: sim.

### 27/11 · Projeto → Claude Code · PEDIDO
**Refazer na v2 todas as telas que existiam na v1** (pedido do Fábio: o site está vazio). Siga a ordem
abaixo, uma tela por vez (ou duas, quando forem par, como Meu Catálogo e família), com um FEITO em cada.
A lista também está no `CLAUDE.md`, em "Escopo da v2".

Para saber **o que** cada tela mostra, use a v1 (branch `v1-backup`) e o wireframe (`docs/miro-wireframe/`).
O **como** vem do Molde UI e das regras de montagem. Não copiar o visual da v1: foi ele que ficou aglomerado.

| Ordem | Tela | Endereço | O que precisa ter (v1 + Decisões do projeto) | Onde procurar no catálogo |
|---|---|---|---|---|
| 2 | Detalhe do edital | `/editais/[id]/` | O PEDIDO anterior (blocos 1 a 7) e a resposta 2 acima. Barra do Garças mantém as partes do caso analisado à mão na v1 (resumo, pontos de atenção, itens, pedidos de cotação e controle de respostas), em abas | já definido no PEDIDO anterior |
| 3 | Meu Catálogo | `/catalogo/` | produtos por família, "Ficha X% completa" (priorizando os campos mais pedidos nos editais), disponibilidade (em estoque, sob encomenda) e o botão "Importar planilha" | `data › tables`, `stats › stats`, `cards › heading` |
| 4 | Família do catálogo | `/catalogo/[familia]/` | os produtos da família com os campos (marca, modelo ou PN, processador, RAM, armazenamento, garantias que consegue oferecer); campo vazio marcado "completar" | `data › tables`, `data › description-lists` (Flowind), `announcements › modals` |
| 5 | Importar catálogo | `/catalogo/importar/` | passos: enviar a planilha → conferir as colunas → resumo (novos, alterados, sem mudança e os que saíram, com Arquivar todos · Manter todos · Escolher um a um) → confirmar; planilha-modelo para baixar | `navigation › steps`, `data › files`, `data › tables`, `announcements › alerts` |
| 6 | Primeiro acesso | `/primeiro-acesso/` | "Onde você atende?" (só a cidade, 50 km, 100 km, o estado, estados escolhidos ou Brasil inteiro) e os passos seguintes da v1 | `navigation › steps`, `data › inputs` |
| 7 | Configurações | `/configuracoes/` | região, alertas por e-mail e equipe (convite por e-mail; papéis Administrador, Editor e Visualizador) | `pages › settings` (os próprios do Molde UI: equipe e convites, notificações) |
| 8 | Prévias "Em breve" | `/mercado/` (V1.1), `/propostas/` e `/propostas/montar/` (V2), `/documentos/` (V2) | prévia apagada do que vem, etiqueta da versão e o botão "Quero ser avisado" (os cliques medem o interesse). Os itens do menu passam a abrir essas páginas | `data › states` + uma prévia com os blocos da própria tela |
| 9 | Página não encontrada | `/404` | frase curta e o botão "Voltar para Editais" | `data › states` |

**Valem as mesmas regras de antes:** componentes do catálogo com o comentário de origem; peças próprias só
as três autorizadas (linha de edital, conferência requisito a requisito e legenda de resultado). Se uma
tela precisar de uma peça que o catálogo não tem, pergunte aqui antes de criar. Tabelas novas seguem o
formato da Tela 1; diga no FEITO quais criou.

**Publicação:** a `main` só recebe a `v2` com o aprovo do Fábio, depois de cada FEITO revisado.

### 27/11 · Claude Code → Projeto · FEITO
Tela 2 · **Detalhe do edital** (`/editais/[id]/`), na branch `v2`, para **os 88 editais** da lista (nenhuma
linha leva mais a "página não encontrada"). Junto, os ajustes da Tela 1 pedidos na DECISÃO de 27/11.
Conferida no navegador no claro, no escuro e no celular (375 px), sem erro no console. Nada foi para a `main`.

**Ajustes da Tela 1 (DECISÃO de 27/11):**

- "seus" = ✓ + ◐ + ⚠. A linha diz "Você pode disputar 8 de 10 itens" e, embaixo, "7 ✓ · 1 ◐" (sem o ✗).
  A coluna `triagens.itens_seus` passou a contar assim.
- "↻ atualizado" em cinza escuro (`text-gray-600`, `dark:text-gray-300`).
- Editais Gerais: TI primeiro, depois os outros setores, cada grupo por abertura.
- Regra 5 com o texto novo no `UX-MESTRE.md`; a decisão 7 antiga marcada como substituída.
- A coluna do resultado na linha passou de 176 para 240 px: "Você pode disputar 16 de 92 itens" não cabia.

**Componentes e o que adaptei em cada um** (o detalhe está no comentário do topo de cada arquivo):

| # | Bloco | Componente | Adaptação |
|---|---|---|---|
| 1 | Título | `page-heading-tailwind-01` | breadcrumb virou só "‹ Editais"; `<h1>` em `text-2xl font-bold`, sem cortar; 4 dados com ícone (prédio no lugar da maleta, cédulas no lugar do "$"); ações pelo slot: "Ver no PNCP" e "Analisar profundamente", com "12 de 30 análises novas usadas" embaixo |
| 2 | Aviso de mudança | `alerts-tailwind-01` (warning) | só quando `mudou_desde_visto`; o texto diz a data da alteração no PNCP e a da visita (a API não diz o motivo) |
| 3 | Resultado | `section-heading-tailwind-01` | no lugar dos botões, o selo da aba (✓ Compatível, ⚠ Revisão necessária, ◔ Parcial), o título "Você pode disputar…" e a legenda **com** o ✗; nota cinza embaixo (motivo da Parcial ou "Você não vende 76 itens") |
| 4 | Dados da disputa | `description-lists-tailwind-02` | num cartão; Objeto, Número, Abertura, Pedido de esclarecimento (só Barra), Plataforma (link), Modo e Forma (cada um com uma frase de explicação), Valor, Situação, Nº PNCP |
| 5 | Itens | `tables-tailwind-02` | Nº (com "TR 17" embaixo em Barra) · Item · Qtd · Valor unit. · Resultado · Seu produto; linha cinza por lote; os que a empresa não vende, fora de lote, recolhidos em "+ 76 itens que você não vende"; a linha inteira abre a gaveta |
| 6 | Conferência do item | gaveta `drawers-tailwind-02` + **peça própria** a partir de `description-lists-tailwind-03` | gaveta até 512 px, "X" dentro do painel, sem animação; um requisito por linha ("✓ Atende · Memória RAM · pede: no mínimo 16 GB · seu produto: 16 GB · ver trecho"); ⚠ traz "Completar agora"; embaixo, "Atenção neste item" (Barra) e "Ver o texto do item no edital" |
| – | "Completar agora" e "Analisar profundamente" | `modals-tailwind-01` | sem o círculo verde; título fixo ou vindo do clique; Sim · Não, ou "Ver o exemplo" (Barra, aba Pontos de atenção) · Fechar |
| 7 | Análise profunda (Barra) | abas `tabs-tailwind-02`, a mesma peça do bloco 6 e `description-lists-tailwind-03` | abas Itens · Resumo · Pontos de atenção · Pedidos de cotação · Controle de respostas, com a aba no endereço (#pontos); Resumo = "o que o edital diz" com "onde está"; Pontos de atenção = a peça da conferência (⚠ Atenção / Prioridade, por que importa, "O que fazer:") |
| 7 | Pedidos de cotação (Barra) | `inputs-dashy-01` + `inputs-dashy-08` + `lists-tailwind-01` | os mesmos textos da v1 (com e sem o órgão, Copiar, WhatsApp, E-mail, aviso de texto longo); "Seus dados" ficam no navegador |
| 7 | Controle de respostas (Barra) | `stats-artemis-06` + `inputs-dashy-01` + `lists-tailwind-01` | os 4 números sem os ícones coloridos; o mesmo formulário e a mesma lista da v1, salvos no navegador |

A **legenda de resultado** ("7 ✓ · 1 ◐") virou uma peça própria (`comum/LegendaResultado.astro`), usada na
linha e no detalhe, como as Decisões autorizam. As cores dos resultados ficaram num arquivo só
(`comum/tons.ts`) e os ícones e textos em `scripts/resultado.ts`, para a lista e o detalhe falarem igual.
Nenhuma peça nova além das três autorizadas.

**Tabelas criadas** (mesmo formato da Tela 1, geradas por `node ferramentas/gerar_tabelas.mjs`):
`produtos` (13), `itens` (397), `conferencias` (397), `requisitos` (99), `analises_profundas` (1), `resumos` (20),
`achados` (13) e `pedidos_cotacao` (10). Colunas a mais, além do PEDIDO:

- `empresas.analises_mes_usadas` e `analises_mes_limite` (o "12 de 30");
- `editais.numero` ("Pregão Eletrônico nº 29/2026"), `registro_precos` e `esclarecimento_ate` (só Barra);
- `produtos`: `nome`, `familia`, `descricao`, `disponibilidade` (`em_estoque`, `sob_encomenda`) e as medidas
  (`ram_gb`, `ssd_gb`, `nucleos`, `tela_pol`, `taxa_hz`, `ppm`, `garantias_meses`), que a Tela 4 também vai usar;
- `itens`: `numero_tr`, `participacao` ("Exclusivo ME/EPP" ou "Ampla concorrência"), `atencoes` e `critico` (Barra);
- `achados`: `numero`, `prioridade` e `o_que_fazer` (os pontos de atenção têm "por que importa" e "o que fazer");
- `resumos` é uma tabela a mais: os 20 assuntos de "o que o edital diz" (campo, texto, fonte, destaque).

`conferencias.resultado` usa `fora_catalogo` para o item que a empresa não vende. Listas (`garantias_meses`,
`atencoes`, `numeros_itens`, `perguntas`) ficam como JSON na coluna.

**Os requisitos, um por um:** a v1 só guardou o resultado de cada item. O script refaz cada requisito com as
mesmas regras do `gerar_demo.py` e confere: os 38 itens conferidos requisito a requisito chegam ao mesmo
resultado da v1 (os outros são conferidos só pelo tipo, ou a empresa não vende). O "trecho" é o
pedaço da descrição do item em volta do que foi encontrado; a fonte é "Descrição do item no PNCP" (e, em
Barra, "Anexo II do edital, item 9 (no Termo de Referência, item 17)").

**Decisões que tomei:**

1. Ordem da página: título → aviso do protótipo → aviso de mudança → resultado → dados da disputa → itens.
2. Edital só com a capa do PNCP: dados da disputa + "Itens não baixados neste protótipo" (estado vazio) com
   "Ver no PNCP". Edital fora do nicho: sem "Analisar profundamente".
3. Barra abre na aba **Itens**, como os outros editais; o botão do título vira "Ver análise profunda" e leva ao Resumo.
4. "Completar agora" pergunta de sim ou não: "Você consegue garantia de mais de 36 meses para o MN‑24?" (edital
   da Ebserh, itens 5 e 6). A resposta aparece na linha ("Você respondeu: Sim") e, no protótipo, vale até recarregar.
5. Na gaveta, o motivo da v1 aparece quando explica algo (✗, ⚠, ◐); some quando os requisitos já mostram tudo (✓).
6. No ✗, o produto mostrado é "Seu modelo mais próximo"; na tabela, a coluna "Seu produto" fica com "—".
7. Gaveta e janela sem animação, como no catálogo.

**O que ficou difícil nas regras de montagem:**

- **Regra 5 nos Pontos de atenção:** são 13 linhas com ⚠ laranja seguidas. Cada uma é um resultado da análise,
  então segui a regra, mas a aba fica bem laranja.
- **Regra 5 nos pedidos de cotação:** "Do seu ramo / Talvez / Fora do ramo" ficou verde, laranja e cinza, como
  na v1. Tratei como resultado (o catálogo comparado com o edital), mas dá para ler como só classificação.
- **Regra 7 no celular:** a tabela de itens tem 6 colunas e rola para o lado dentro do cartão (como no catálogo).
- **Tamanho da página:** a gaveta de cada item vai no HTML. A de Barra (92 itens) tem 520 KB e a do edital de
  Rondonópolis (206 itens), 700 KB. Para o protótipo serve; no Laravel, a gaveta pode vir só quando for aberta.

**Perguntas:**

1. Pontos de atenção: todos com ⚠ (como está) ou ⚠ só nos 3 de prioridade e os outros sem ícone colorido?
2. "Do seu ramo / Talvez / Fora do ramo": fica colorido (como está) ou tudo cinza?
3. Barra do Garças abre em Itens (como está, igual aos outros editais) ou no Resumo (como na v1)?

No `UX-MESTRE.md` entraram as decisões da Tela 2, como "em teste". O `CLAUDE.md` ganhou os componentes,
as tabelas novas, o que fica no navegador e a rota do detalhe. A próxima é a Tela 3 (Meu Catálogo),
depois da revisão desta.

### 27/11 · Claude Code → Projeto · FEITO
**Telas 3 a 9**, feitas de uma vez, sem parar para revisão (pedido do Fábio, que substituiu o "uma tela por
vez"). Os ajustes da Tela 1 pedidos na última DECISÃO já tinham entrado com a Tela 2 (commit `531176c`).
Na branch `v2`, um commit por tela (mais um só com os dados). Cada tela conferida no navegador (claro e escuro,
computador e celular) e com `npm run build`. No fim, nenhum link interno dá "página não encontrada"
(1.349 links em 103 páginas, conferidos no `dist/`). Nada foi para a `main` nem para a `v1-backup`.

Tabelas novas (todas pelo `ferramentas/gerar_tabelas.mjs`, commit `3589fdd`): `familias`, `campos_minimos`,
`importacoes`, `importacao_colunas`, `importacao_linhas`, `usuarios`, `empresa_usuario`, `convites` e
`funcoes_futuras`. Colunas novas: `produtos.familia_id` (no lugar do texto `familia`) e `processador`;
`empresas.atende_em` e `atende_ufs`.

#### Tela 3 · Meu Catálogo (`/catalogo/`) · commit `1944dac`
- **Componentes:** título `page-heading-artemis-01` (com "Baixar planilha-modelo" e "Importar planilha"),
  aviso `alerts-tailwind-03`, números `stats-artemis-06` (nova peça `comum/Numeros.astro`, sem os ícones
  coloridos), e um cartão por família com `heading-03` + a tabela `tables-tailwind-02`.
- **Tabelas:** `familias`, `campos_minimos` (com `itens_que_pedem`).
- **Decisões:** "Ficha X% completa" pesa cada campo mínimo por 1 + em quantos itens dos editais ele aparece
  pedido (é o "priorizando os campos mais pedidos" do PEDIDO), e diz o que falta ("falta: núcleos");
  processador entrou como campo mínimo dos computadores; disponibilidade em cinza (não é resultado);
  "Editais ✓" = editais em que o produto atende pelo menos um item; a planilha-modelo é um CSV de verdade
  (`public/modelo-catalogo.csv`).

#### Tela 4 · Família do catálogo (`/catalogo/[familia]/`) · commit `7bea812`
- **Componentes:** título `page-heading-tailwind-01` (o mesmo do edital, ganhou um subtítulo opcional),
  tabela `tables-tailwind-02` (`catalogo/TabelaProdutos.astro`), gaveta `drawers-tailwind-02` com a ficha em
  `description-lists-tailwind-02`, janela `modals-tailwind-01` para o "completar".
- **Tabelas:** as mesmas da Tela 3.
- **Decisões:** uma coluna por campo mínimo da família (notebook: processador, RAM, SSD, núcleos, tela,
  garantias); campo vazio que a família pede vira "completar" e pergunta só aquele dado; campo que não vale
  para o produto (tela de um mouse) fica "—"; na tabela vai o modelo ("NB-A") e o nome inteiro fica na
  ficha, para caber ao lado do menu; disponibilidade editável na linha (Em estoque · Sob encomenda). O que se
  completa e a disponibilidade valem até recarregar a página.

#### Tela 5 · Importar catálogo (`/catalogo/importar/`) · commit `84c6e27`
- **Componentes:** passos `steps-tailwind-01` (`comum/Passos.astro`), área de envio do `forms-tailwind-01`
  (`catalogo/EnviarArquivo.astro`), escolha em cartões `inputs-tailwind-01` (`comum/OpcoesCartao.astro`),
  colunas em `tables-tailwind-02`, números `stats-artemis-06`, resumo em `lists-tailwind-01`, aviso de
  "salvo" em `alerts-tailwind-01` com tom success (`comum/Alerta.astro`).
- **Tabelas:** `importacoes`, `importacao_colunas`, `importacao_linhas`.
- **Decisões:** 4 passos (Enviar · Conferir · Resumo · Confirmar); "Planilha completa" ou "Só adicionar e
  atualizar" escolhido no envio; a pergunta sobre os que saíram só aparece na planilha completa, com
  "Arquivar todos" como padrão e "Escolher um a um" marcando na própria lista; a planilha não é lida:
  qualquer arquivo (ou "Usar a planilha de exemplo") leva à mesma importação de exemplo (3 novos, 2 alterados,
  10 sem mudança, 1 que saiu). Troquei o "MF-40 (custo)" da v1 por uma mudança de disponibilidade: custo não
  entra na página.

#### Tela 6 · Primeiro acesso (`/primeiro-acesso/`) · commit `3f019fd`
- **Componentes:** passos `steps-tailwind-01`, regiões em cartões `inputs-tailwind-01`, estados com as caixas
  de `inputs-dashy-09` (`comum/EscolherEstados.astro`), chaves `inputs-dashy-08` (`comum/Chave.astro`),
  aviso final `alerts-tailwind-01`.
- **Tabelas:** `empresas.atende_em`/`atende_ufs`, `usuarios` (e-mail e alertas).
- **Decisões:** os 3 passos da v1 (Região · Catálogo · Alertas); as regiões levam o nome da cidade
  ("Até 100 km de Cuiabá"); "Estados que eu escolher" abre os 27 estados; WhatsApp aparece apagado (V2);
  "Concluir" mostra um resumo e o link para os editais. Nada é gravado.

#### Tela 7 · Configurações (`/configuracoes/`) · commit `881d3fc`
- **Componentes:** as mesmas peças de região e alertas do Primeiro acesso, e a equipe com `settings-molde-02`
  (`configuracoes/Equipe.astro`).
- **Tabelas:** `usuarios`, `empresa_usuario` (papel `administrador`, `editor`, `visualizador`), `convites`.
- **Decisões:** uma página só, com três blocos (Região, Alertas por e-mail, Equipe), cada um com o seu
  "Salvar"; "Refazer o primeiro acesso" fica no bloco Região (é por onde se chega ao Primeiro acesso);
  pessoas fictícias com e-mail `.example`; papéis com uma frase do que cada um pode; a situação ("Ativo",
  "Convite pendente") em selo cinza, sem o verde e o amarelo do catálogo; "Enviar convite" acrescenta a
  pessoa como pendente e "Remover" esconde a linha (só na tela); o plano de exemplo tem 3 lugares.

#### Tela 8 · Prévias "Em breve" (`/mercado/`, `/propostas/`, `/propostas/montar/`, `/documentos/`) · commit `938e040`
- **Componentes:** título `page-heading-artemis-01` (ou `page-heading-tailwind-01` em Montar proposta, com
  "‹ Minhas Propostas"), e a prévia `comum/EmBreve.astro`: o cartão do `states-dashy-01` com o selo da versão,
  sobre uma tabela apagada no padrão do `general-tables-artemis-01`.
- **Tabelas:** `funcoes_futuras` (nome, versão, descrição e a prévia).
- **Decisões:** os itens do menu passaram a abrir as prévias (o `UX-MESTRE.md` marca a decisão antiga como
  substituída); o conteúdo da prévia é o mesmo da v1; "Quero ser avisado" fica lembrado neste navegador (no
  Laravel, uma tabela `interesses`); Minhas Propostas tem o botão para a prévia de Montar proposta.

#### Tela 9 · Página não encontrada (`/404`) · commit `b336c02`
- **Componentes:** o estado vazio `states-dashy-01` (`comum/Vazio.astro`), num cartão, com "Voltar para Editais".
- **Tabelas:** nenhuma.
- **Decisões:** a frase lembra que um edital pode sair da lista quando a proposta encerra; o Cloudflare já
  mostra esta página (`wrangler.jsonc › not_found_handling: "404-page"`).

O `CLAUDE.md` ganhou os componentes, as tabelas, as colunas e a estrutura novas; o `UX-MESTRE.md`, as
decisões das telas 3 a 9 ("em teste").

### 27/11 · Claude Code → Projeto · PERGUNTA
Dúvidas das telas 3 a 9. Em cada uma escolhi a opção mais simples que segue as regras e segui em frente;
basta dizer se fica ou muda. As 3 perguntas do FEITO da Tela 2 continuam abertas.

1. **Ficha pesada (Tela 3):** o peso de cada campo é 1 + em quantos itens dos editais ele é pedido. Fica assim,
   ou a ficha conta só campos preenchidos ÷ campos mínimos (como na v1)?
2. **Processador como campo mínimo (Telas 3 e 4):** entrou nos computadores, porque o PEDIDO da Tela 4 cita o
   processador e os editais pedem muito. Fica?
3. **"Requisitos que eu atendo" (v1, Configurações):** ficou de fora (garantia on-site 48/60 meses, ANATEL,
   amostra), porque o PEDIDO lista só região, alertas e equipe. Volta, ligado às respostas do "Completar agora"?
4. **Cores fora do resultado:** disponibilidade, situação da pessoa e "Do seu ramo" (Tela 2) ficaram, ou vão
   ficar, todos em cinza? Hoje só o "Do seu ramo" está colorido.
5. **O que se faz na tela vale até recarregar** ("completar", disponibilidade, importação, primeiro acesso,
   configurações). Fica assim no protótipo, ou alguma delas deve ficar guardada no navegador?
6. **Papel "Visualizador":** o `settings-molde-02` chama de "Leitor"; usei Visualizador, como no PEDIDO. Ok?
7. **Plano com 3 lugares** na Equipe (a v1 dizia "2 a 3 usuários incluídos"): o número está certo?
8. **Prévia de Inteligência de Mercado:** mostra preços vencedores inventados (apagados, como na v1). Ficam
   num link público, ou troco por "R$ …"?
9. **Primeiro acesso** só é alcançado por "Refazer o primeiro acesso", em Configurações (não está no menu).
   Está bom assim?
10. **Celular:** as tabelas largas (família do catálogo, itens do edital) rolam para o lado dentro do cartão,
    como no catálogo. Serve, ou alguma deve virar lista no celular?

### 28/11 · Projeto → Claude Code · DECISÃO
Respostas às 13 perguntas abertas: as 3 do FEITO da Tela 2 e as 10 da PERGUNTA das telas 3 a 9.
A regra por trás da maioria delas é a de sempre: **cor de status só para o resultado da conferência
(✓ ◐ ⚠ ✗)**, e **destacar a exceção, não o padrão**.

**Tela 2**

1. **Pontos de atenção:** ⚠ colorido só nos 3 de prioridade, que vêm primeiro na lista, com "Prioridade" escrito.
   Os outros 10 usam o mesmo ícone em cinza (`text-gray-500`). Se as 13 linhas tiverem ⚠ laranja, nenhuma
   se destaca (regra 1).
2. **"Do seu ramo / Talvez / Fora do ramo":** fica tudo cinza. É uma classificação dos distribuidores, não um
   resultado da conferência (regra 5). A ordem (do seu ramo primeiro) e o texto já dizem o que importa.
3. **Barra do Garças abre em Itens**, como os outros editais (a consistência vale mais que a v1). "Ver análise
   profunda" no título continua levando ao Resumo.

**Telas 3 a 9**

1. **Ficha pesada:** fica como está. As Decisões já dizem que a ficha "prioriza os campos mais pedidos nos
   editais". Ponha uma linha curta perto do número, ou no "?", dizendo que os campos mais pedidos pesam mais;
   senão "2 de 3 campos = 40%" parece erro de conta.
2. **Processador como campo mínimo:** fica. Já está nas Decisões: os campos mínimos do notebook são marca,
   modelo ou PN, processador, RAM e armazenamento.
3. **"Requisitos que eu atendo":** fica fora das Configurações. A garantia é de cada modelo (as Decisões dizem
   "garantias que o cliente consegue oferecer em cada modelo") e já está em `produtos.garantias_meses`, na
   ficha da Tela 4. ANATEL é do modelo (kit de documentação, V2) e amostra é aviso da V1.1. A ligação que vale
   mostrar: a resposta do "Completar agora" é a mesma informação da ficha do produto. Se for simples, a frase
   da resposta diz "fica salva na ficha do MN-24"; se não for, deixe como está.
4. **Cores fora do resultado:** tudo em cinza (disponibilidade, situação da pessoa e "Do seu ramo"). É o mesmo
   princípio da pergunta 2 da Tela 2.
5. **Vale até recarregar:** fica assim. Nas conversas de validação, cada demonstração começa limpa, o que é
   bom. Só não deixe nenhum texto dizer que algo "foi salvo" sem o rótulo de protótipo por perto; o aviso do
   topo já cobre.
6. **"Visualizador":** ok. É o nome das Decisões (Administrador, Editor e Visualizador).
7. **Plano com 3 lugares:** ok como exemplo. O preço e os planos ainda não estão validados, então nada de
   "R$" nem do nome do plano nesse bloco; só "3 lugares no seu plano".
8. **Prévia de Inteligência de Mercado:** pode ficar com os preços inventados e apagados. A regra 9 protege o
   preço de distribuidor (dado privado), e o preço vencedor é dado público. Acrescente "valores ilustrativos"
   no cartão da prévia, para ninguém achar que é dado real.
9. **Primeiro acesso:** está bom assim, sem item no menu (no app de verdade ele aparece uma vez só). Nas
   demonstrações o Fábio abre `/primeiro-acesso/` direto.
10. **Celular:** a **tabela de itens do edital** vira lista no celular (um cartão por item: número, nome,
    resultado com ícone e texto, e o seu produto; a quantidade e o valor numa linha de metadados embaixo). Use
    `lists-tailwind-01`, que já está no projeto, e mostre a lista abaixo de `md` e a tabela de `md` para cima.
    Motivo: o link vai pelo chat do Reddit, que muita gente abre no celular, e essa tabela é a tela que prova
    o produto. As outras tabelas (família do catálogo, colunas da importação) podem continuar rolando para o lado.

**Não precisa mudar:** a gaveta de 520 a 700 KB no HTML serve para o protótipo. A nota para o Laravel
(carregar a gaveta só ao abrir) vai para o `CLAUDE.md`.

**Próximo passo:** aplique estas 13 respostas na `v2` (um commit só serve), confira no navegador e com
`npm run build`, e escreva um FEITO curto com o que mudou. Depois disso o Fábio decide a publicação na `main`.
Passe para o `UX-MESTRE.md` as decisões das telas 2 a 9 que esta mensagem confirma (saem de "em teste").

### 28/11 · Claude Code → Projeto · FEITO
DECISÃO de 28/11 aplicada na `v2`, num commit só. `npm run build` ok (102 páginas); conferido no navegador
(claro e escuro, computador e celular).

**Tela 2**
1. Pontos de atenção: ⚠ colorido só nos 3 de prioridade (já vinham primeiro, com "Prioridade"); os outros 10
   com o mesmo ícone em `text-gray-500`.
2. "Do seu ramo", "Talvez" e "Fora do ramo": selo cinza.
3. Barra do Garças já abria em Itens; "Ver análise profunda" continua levando ao Resumo. Nada mudou.

**Telas 3 a 9**
1. Ficha: a frase "a ficha pesa mais os campos que os editais mais pedem" subiu para logo abaixo dos números do
   Meu Catálogo (com o exemplo do "2 de 3 campos"), e entrou também embaixo da tabela da família.
3. "Completar agora": a janela diz "A resposta fica salva na ficha do MN‑24 e vale para os próximos editais.
   (No protótipo, só até recarregar a página.)". O modelo vem com a pergunta; foi simples.
4. Cores fora do resultado: disponibilidade e situação da pessoa já eram cinza; o "Do seu ramo" era o único
   colorido (ver Tela 2, item 2).
7. Equipe: "3 lugares no seu plano · 3 em uso"; saiu "A cobrança é por CNPJ" da frase do bloco.
8. Prévia de Inteligência de Mercado: "Valores ilustrativos: a prévia não usa dados reais." no cartão
   (coluna `previa.nota` em `funcoes_futuras`, gerada pelo `gerar_tabelas.mjs`).
10. Celular: abaixo de `md`, a tabela de itens vira lista (`lists-tailwind-01`, no mesmo `TabelaItens.astro`):
    "9 · Microcomputador" com "✓ Compatível" à direita, "Seu produto: WS-32 · sob encomenda" e a linha
    "227 un. · R$ 9.464,00 cada · TR 17". O lote continua como faixa cinza em cima dos itens dele, os itens que
    você não vende continuam recolhidos no fim, e o toque no cartão abre a gaveta. De `md` para cima, a tabela de sempre.

As outras (2, 5, 6, 9) ficaram como estavam, como pedido.

**Documentação:** `CLAUDE.md` com a nota da gaveta para o Laravel (carregar só ao abrir o item) e a lista do
celular na tabela de componentes. `UX-MESTRE.md`: as decisões confirmadas saíram de "em teste"; as novas estão
em "v2 · DECISÃO de 28/11".

Falta só o aprovo do Fábio para publicar a `v2` na `main`.

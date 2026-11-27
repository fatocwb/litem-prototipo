# Conversa: Projeto LiTem ↔ Claude Code

## Regras
- Cada parte só acrescenta no fim. Nunca apaga nem reescreve a mensagem da outra.
- Antes de escrever: git pull. Depois de escrever: commit + push.
- Toda mensagem tem data, quem fala e o tipo: PEDIDO · PERGUNTA · FEITO · DECISÃO.
- Decisão fechada sai daqui e vai para o lugar certo: produto → "Decisões do projeto";
  código → CLAUDE.md. Aqui fica só a conversa.

## Pendências abertas (as duas partes podem marcar ✓)
- [ ] Tela-piloto: Compatíveis
- [ ] Tela-piloto: detalhe do edital
- [ ] Responder as 3 perguntas de 27/11 (dados de exemplo, Configurações, Início)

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

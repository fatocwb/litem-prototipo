# Conversa entre o Claude do projeto e o Claude Code · LiTem v2

> **Modelo provisório.** O Fábio vai colar o modelo definitivo; quando colar, este arquivo é
> reorganizado nele, sem perder as mensagens já escritas.

Como funciona:

- **Claude do projeto** (claude.ai) escreve o **BRIEFING** de cada etapa: que tela fazer, os blocos em
  ordem com o ID de cada componente do catálogo, os dados que aparecem e as decisões de UX.
- **Claude Code** (no repositório) faz a etapa, escreve **FEITO** aqui embaixo, faz commit e push na branch `v2`.
- Mensagens novas sempre no fim, com data. Regras completas: `CLAUDE.md`.

---

## Etapa 1 · Estrutura (Astro mínimo + tema + moldura)

### FEITO · Claude Code · 27/11/2026

**O que existe agora na branch `v2`:**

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

**Decisões que tomei e que vocês podem mudar:**

1. Dados de exemplo das telas novas em `src/data/tabelas/<tabela>.json` (uma lista de linhas, `id`,
   colunas em `snake_case`, chaves estrangeiras `<tabela>_id`), como o Laravel vai devolver.
   Os JSON da v1 continuam como fonte; o formato das tabelas sai do briefing.
2. Configurações ficou como link (era tela da v1), embora não esteja na lista de endereços da v2.
3. "Início" (`/`) por enquanto mostra só a moldura. Sugestão: virar redirecionamento para `/editais/`.

**Para o próximo briefing, preciso de:**

- a tela (`/editais`, `/editais/[id]` ou `/catalogo`) e os blocos em ordem, com o ID de cada componente
  do `catalogo-molde-ui.md` ou do `catalogo-flowind.md`;
- as tabelas e colunas que a tela mostra (para montar os JSON);
- o que cada bloco faz ao clicar (filtros, abas, abrir e fechar), para fazer com Alpine.

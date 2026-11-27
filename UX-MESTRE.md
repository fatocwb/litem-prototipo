# UX-MESTRE · o que está dando certo na tela

Registro das decisões de experiência do usuário do LiTem, com o motivo de cada uma.
Regra: uma linha nova a cada decisão; nunca apagar (se mudar, marcar como "substituída" e dizer por quê).

Formato: **Decisão** · por quê · onde · data · status

## Visual geral

- **Base visual: Flex UI (Shuffle), modo claro** · uma linguagem só em todas as telas; cinzas gray, destaque indigo, cartões brancos sobre faixa cinza · todo o protótipo · 16/11/2026 · **substituída na v2 (27/11/2026)**: o visual ficou aglomerado; a v2 usa o Molde UI com o tema Artemis (ver abaixo)
- **Menu lateral fixo no computador (a partir de 1280 px) e gaveta no celular** · padrão da Flex (vertical-02) · menu lateral · 16/11/2026 · **substituída na v2 (27/11/2026)**: menu do Artemis, fixo a partir de 1024 px
- **v2: Molde UI com o tema Artemis, claro e escuro** · uma UI só, com tokens (a "roupa" troca num arquivo); DM Sans, indigo #382CDD, cinza azulado, raio 4px; escuro como opção, claro como padrão · todo o protótipo · 27/11/2026 · em teste
- **v2: menu lateral claro do Artemis (vertical-artemis-02), fixo a partir de 1024 px, gaveta no celular** · menu limpo, item marcado em destaque sólido; Esc ou clique fora fecha a gaveta · moldura · 27/11/2026 · em teste
- **v2: menu com duas seções, "Principal" (Editais, Meu Catálogo) e "Em breve" (Inteligência de Mercado V1.1, Minhas Propostas V2, Documentos V2), e Configurações embaixo** · mantém a decisão de mostrar para onde o produto vai, mas separa o que já funciona do que ainda não existe (os itens "Em breve" não são links) · moldura · 27/11/2026 · em teste
- **v2: botão claro/escuro ao lado do logo, escolha lembrada no navegador** · fica no mesmo lugar no computador e na gaveta do celular; a página não "pisca" ao abrir no escuro · moldura · 27/11/2026 · em teste

## v2 · Tela Editais (27/11/2026, regras de montagem do PEDIDO de 27/11)

- **Rotular a exceção, não o padrão** · edital novo ganha um ponto (primary); já aberto não ganha nada; só a análise profunda feita ganha um ícone (lupa cinza) · linha de edital · 27/11/2026 · em teste
- **O ponto de "novo" só nos editais da triagem** (Compatíveis, Revisão, Parcial) · edital sem itens seus ou fora do nicho não pede atenção; com o ponto, a aba Editais Gerais ficaria cheia de pontos · linha de edital · 27/11/2026 · em teste
- **Na lista, só os valores, sem rótulos** (órgão · cidade/UF · plataforma, em cinza) · rótulo repetido em cada linha era o que aglomerava a v1; os rótulos aparecem uma vez, no detalhe · linha de edital · 27/11/2026 · em teste
- **Um selo por linha, o resultado, sempre com ícone + texto** ("✓ 9 de 10 itens são seus") e a legenda embaixo ("8 ✓ · 1 ◐") · o índigo do destaque e o azul do Parcial são vizinhos; "novo" e "↻ atualizado" são marcas pequenas, não selos · linha de edital · 27/11/2026 · em teste
- **Ícone da Parcial: ◔** · a regra pedia ícone + texto e a Parcial não tinha ícone; ◐ já é "mesmo tipo" · selo e legenda · 27/11/2026 · em teste
- **Cor só para resultado; cartão sem borda colorida; aviso de protótipo uma vez só, no topo** · a cor volta a significar alguma coisa · página Editais · 27/11/2026 · em teste
- **Valor e data alinhados à direita, valor sempre completo (R$ 16.547.675,80)** · o mesmo formato em todas as linhas deixa comparar de olho; "mi" e "mil" misturados não alinham · linha de edital · 27/11/2026 · em teste
- **"abre em 5 dias" na linha, data e hora completas ao parar o mouse** · o prazo relativo é o que decide; a data exata está a um gesto · linha de edital · 27/11/2026 · em teste
- **A frase que explica a aba fica na mesma linha do filtro** (frase à esquerda, região à direita) · substitui o "?" da v1 sem criar mais uma faixa na tela · página Editais · 27/11/2026 · em teste
- **Linha lado a lado só a partir de 1280 px; abaixo disso, resultado e valor descem para baixo do texto** · com o menu lateral, em 1024 px o objeto quebrava em 3 linhas · linha de edital · 27/11/2026 · em teste
- **A aba fica no endereço (#revisao)** · mesma decisão da página do edital na v1: dá para mandar o link direto · página Editais · 27/11/2026 · em teste

## Página do edital (16/11/2026, a partir da planilha de Barra do Garças)

- **Duas datas no topo: disputa e prazo de esclarecimento, com "faltam X dias"** · são os dois prazos que fazem o fornecedor perder o edital; o de esclarecimento é o que mais se esquece · Cabeçalho · 16/11/2026 · em teste
- **Contagem por dias de calendário, no horário de Brasília** · "faltam 3 dias" para um prazo daqui a 2 dias confunde · `formatar.ts` · 16/11/2026 · em teste
- **As 5 partes da planilha viraram abas, na mesma ordem** (Resumo, Pontos de atenção, Itens, Pedidos de cotação, Controle de respostas) · quem já viu a planilha reconhece; a aba fica no endereço (#itens) para mandar o link direto · página do edital · 16/11/2026 · em teste
- **Número em cada aba** (13 pontos, 92 itens, 10 pedidos) · mostra o tamanho do trabalho antes de abrir · abas · 16/11/2026 · em teste
- **"O que o edital diz" sempre com "onde está"** · o pregoeiro lê ao pé da letra; o fornecedor precisa conferir no texto oficial · Resumo · 16/11/2026 · em teste
- **Pontos de atenção: "por que importa" separado de "o que fazer" (verde)** · o fornecedor quer a ação, não só o problema · Pontos de atenção · 16/11/2026 · em teste
- **Os 3 primeiros pontos marcados como prioridade** · são os que desclassificam (numeração, inversão de fases, balanço) · Pontos de atenção · 16/11/2026 · em teste
- **Item com dois números: "Nº 6" (sistema) e "TR 8"** · neste edital 87 de 92 itens têm número diferente no Termo de Referência · Itens · 16/11/2026 · em teste
- **Filtros "Só do meu ramo" e "Só com atenção"** · o fornecedor misto quer ver só o que é dele e só o que pode dar problema · Itens · 16/11/2026 · em teste
- **Requisitos um por linha, texto original escondido em "Texto original do edital"** · o texto em maiúsculas corrido é difícil de conferir; o original continua a um clique · Itens · 16/11/2026 · em teste
- **Selo vermelho para atenção crítica (itens 6 e 16), amarelo para as outras** · unidade de medida errada muda o preço inteiro · Itens · 16/11/2026 · em teste
- **Pedido de cotação: um texto por tipo de distribuidor, com Copiar, WhatsApp e E-mail** · um edital misto vira vários pedidos; o fornecedor manda pelo canal que já usa · Pedidos de cotação · 16/11/2026 · em teste
- **"Seus dados" preenchem todos os pedidos de uma vez e ficam salvos no navegador** · ninguém quer digitar o nome 10 vezes · Pedidos de cotação · 16/11/2026 · em teste
- **Chave "Mostrar o nome do órgão" ligada por padrão, com a explicação embaixo** · decisão de 13/11: esconder é opção, não regra (fabricante dá preço especial para oportunidade registrada) · Pedidos de cotação · 16/11/2026 · em teste
- **Aviso de texto longo antes do WhatsApp/e-mail** · alguns aplicativos cortam mensagens grandes; "Copiar" sempre funciona · Pedidos de cotação · 16/11/2026 · em teste
- **Controle de respostas mede só quem respondeu e em quanto tempo, sem preços** · é o número que decide se o pedido de cotação vira pilar (taxa de resposta); preço do distribuidor não pode ficar numa página pública · Controle de respostas · 16/11/2026 · em teste
- **Menu lateral com a estrutura final e etiqueta da versão (V1, V1.1, V2)** · mostra para onde o produto vai sem prometer data · menu lateral · 16/11/2026 · em teste

## Wireframe recriado (16/11/2026, as 18 telas do Miro)

- **Editais reais do PNCP nos exemplos, conferência simulada e avisada no topo** · cartão inventado com nome de órgão real parece dado verdadeiro num link público; o aviso deixa claro o que é simulação · Geral e edital · 16/11/2026 · em teste
- **Catálogo de exemplo com marca fictícia (TesteTech)** · ninguém confunde com um produto real · catálogo · 16/11/2026 · em teste
- **Exemplo fictício só onde não há caso real, com faixa amarela "Exemplo fictício"** · nenhum edital real da amostra tinha lote conhecido; a aba Parcial precisava de um caso · edital de exemplo · 16/11/2026 · em teste
- **Selos NOVO/ABERTO guardados no navegador de quem olha** · mostram o que ainda não foi aberto sem precisar de conta · Geral · 16/11/2026 · em teste
- **↻ ATUALIZADO quando o PNCP registra alteração 1 dia ou mais depois da publicação** · dado real da API (data de atualização); o motivo não vem na API · Geral e edital · 16/11/2026 · em teste
- **Revisão resolvida com um clique ("Confirmo que atende") e lembrada** · decisão de 04/11: a resposta fica salva para sempre · aba Conferência · 16/11/2026 · em teste
- **Itens que você não vende ficam recolhidos e em cinza** · item disputado sozinho que o cliente não vende não pesa · aba Conferência · 16/11/2026 · em teste
- **Funções futuras com prévia apagada e "Quero ser avisado"** · os cliques medem o interesse (decisão do menu lateral) · Inteligência de Mercado, Minhas Propostas, Montar proposta, Documentos · 16/11/2026 · em teste

## Falta na Flex (lista para procurar nas outras UIs)

Peças que a Flex UI não tem e foram feitas à mão, no estilo dela:

- **Indicador de passos (stepper)** · primeiro acesso e importar catálogo (`components/comum/Passos.astro`)
- **Chave liga/desliga (switch)** · "Mostrar o nome do órgão no pedido"
- **Dica ao passar o mouse (tooltip)** · ⓘ do modo de disputa e ? das abas (hoje é o `title` do navegador)
- **Selos/badges** · Compatível, NOVO, ATUALIZADO, ✓ ⚠ ✗ ◐, versão V1.1/V2
- **Tela "Em breve" com prévia apagada** (`components/comum/EmBreve.astro`)
- **Área de arrastar arquivo (dropzone)** · importar catálogo (conferir se o forms-01 da Flex serve)
- **Lista que abre e fecha (acordeão)** · detalhe de cada item

## A testar com fornecedores

- O fornecedor entende sozinho as abas, sem explicação?
- Ele usa o "Copiar" ou o "WhatsApp"? Manda o pedido com ou sem o nome do órgão?
- O "Do seu ramo" bate com o que ele vende?

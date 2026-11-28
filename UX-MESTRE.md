# UX-MESTRE · o que está dando certo na tela

Registro das decisões de experiência do usuário do LiTem, com o motivo de cada uma.
Regra: uma linha nova a cada decisão; nunca apagar (se mudar, marcar como "substituída" e dizer por quê).

Formato: **Decisão** · por quê · onde · data · status

## Visual geral

- **Base visual: Flex UI (Shuffle), modo claro** · uma linguagem só em todas as telas; cinzas gray, destaque indigo, cartões brancos sobre faixa cinza · todo o protótipo · 16/11/2026 · **substituída na v2 (27/11/2026)**: o visual ficou aglomerado; a v2 usa o Molde UI com o tema Artemis (ver abaixo)
- **Menu lateral fixo no computador (a partir de 1280 px) e gaveta no celular** · padrão da Flex (vertical-02) · menu lateral · 16/11/2026 · **substituída na v2 (27/11/2026)**: menu do Artemis, fixo a partir de 1024 px
- **v2: Molde UI com o tema Artemis, claro e escuro** · uma UI só, com tokens (a "roupa" troca num arquivo); DM Sans, indigo #382CDD, cinza azulado, raio 4px; escuro como opção, claro como padrão · todo o protótipo · 27/11/2026 · em teste
- **v2: menu lateral claro do Artemis (vertical-artemis-02), fixo a partir de 1024 px, gaveta no celular** · menu limpo, item marcado em destaque sólido; Esc ou clique fora fecha a gaveta · moldura · 27/11/2026 · em teste
- **v2: menu com duas seções, "Principal" (Editais, Meu Catálogo) e "Em breve" (Inteligência de Mercado V1.1, Minhas Propostas V2, Documentos V2), e Configurações embaixo** · mantém a decisão de mostrar para onde o produto vai, mas separa o que já funciona do que ainda não existe (os itens "Em breve" não são links) · moldura · 27/11/2026 · **substituída na Tela 8 (27/11/2026)**: os itens "Em breve" agora abrem a prévia de cada função
- **v2: botão claro/escuro ao lado do logo, escolha lembrada no navegador** · fica no mesmo lugar no computador e na gaveta do celular; a página não "pisca" ao abrir no escuro · moldura · 27/11/2026 · em teste

## v2 · Tela Editais (27/11/2026, regras de montagem do PEDIDO de 27/11)

- **Cores de status só para o resultado; primary só para ação e navegação** · texto da regra 5 acertado na revisão da Tela 1: aba marcada, "Próxima", "Ver Brasil inteiro" e o desenho do estado vazio ficam no primary; success, warning, danger e info, só no resultado · todas as telas · 27/11/2026 · em teste
- **Rotular a exceção, não o padrão** · edital novo ganha um ponto (primary); já aberto não ganha nada; só a análise profunda feita ganha um ícone (lupa cinza) · linha de edital · 27/11/2026 · em teste
- **"↻ atualizado" em cinza escuro, não em laranja** · é uma marca, não um status; o laranja fica só no ⚠ (na aba Revisão eram dois laranjas) · linha de edital · 27/11/2026 · em teste
- **Editais Gerais: TI primeiro, depois os outros setores, cada grupo por abertura** · decisão de 07/11 do projeto; a primeira página deixava de mostrar só linhas cinza · página Editais · 27/11/2026 · em teste
- **O ponto de "novo" só nos editais da triagem** (Compatíveis, Revisão, Parcial) · edital sem itens seus ou fora do nicho não pede atenção; com o ponto, a aba Editais Gerais ficaria cheia de pontos · linha de edital · 27/11/2026 · em teste
- **Na lista, só os valores, sem rótulos** (órgão · cidade/UF · plataforma, em cinza) · rótulo repetido em cada linha era o que aglomerava a v1; os rótulos aparecem uma vez, no detalhe · linha de edital · 27/11/2026 · em teste
- **Um selo por linha, o resultado, sempre com ícone + texto** ("✓ 9 de 10 itens são seus") e a legenda embaixo ("8 ✓ · 1 ◐") · o índigo do destaque e o azul do Parcial são vizinhos; "novo" e "↻ atualizado" são marcas pequenas, não selos · linha de edital · 27/11/2026 · **texto substituído na revisão da Tela 1 (27/11/2026)**: "seus" contava o ✗ junto (ver abaixo)
- **"Você pode disputar 8 de 10 itens": seus = ✓ + ◐ + ⚠; o ✗ (não atende) sai da conta e da legenda da lista** · "seu" é o que a empresa pode disputar; o ⚠ conta enquanto falta completar; o ✗ aparece só no detalhe do edital · linha de edital e detalhe · 27/11/2026 · em teste
- **Ícone da Parcial: ◔** · a regra pedia ícone + texto e a Parcial não tinha ícone; ◐ já é "mesmo tipo" · selo e legenda · 27/11/2026 · em teste
- **Cor só para resultado; cartão sem borda colorida; aviso de protótipo uma vez só, no topo** · a cor volta a significar alguma coisa · página Editais · 27/11/2026 · em teste
- **Valor e data alinhados à direita, valor sempre completo (R$ 16.547.675,80)** · o mesmo formato em todas as linhas deixa comparar de olho; "mi" e "mil" misturados não alinham · linha de edital · 27/11/2026 · em teste
- **"abre em 5 dias" na linha, data e hora completas ao parar o mouse** · o prazo relativo é o que decide; a data exata está a um gesto · linha de edital · 27/11/2026 · em teste
- **A frase que explica a aba fica na mesma linha do filtro** (frase à esquerda, região à direita) · substitui o "?" da v1 sem criar mais uma faixa na tela · página Editais · 27/11/2026 · em teste
- **Linha lado a lado só a partir de 1280 px; abaixo disso, resultado e valor descem para baixo do texto** · com o menu lateral, em 1024 px o objeto quebrava em 3 linhas · linha de edital · 27/11/2026 · em teste
- **A aba fica no endereço (#revisao)** · mesma decisão da página do edital na v1: dá para mandar o link direto · página Editais · 27/11/2026 · em teste

## v2 · Tela Detalhe do edital (27/11/2026, PEDIDO de 27/11, blocos 1 a 7)

- **Todo edital da lista tem página; sem itens baixados, a página diz isso e aponta para o PNCP** · nenhuma linha leva a "página não encontrada"; os rótulos ("Modo da disputa", "Forma da disputa") aparecem uma vez, aqui · página do edital · 27/11/2026 · em teste
- **Ordem fixa: título → aviso → resultado → dados da disputa → itens** · o resultado ("Você pode disputar 16 de 92 itens") vem antes dos dados, porque é o que decide se vale abrir o resto · página do edital · 27/11/2026 · em teste
- **No detalhe, a legenda mostra o ✗** ("3 ✓ · 2 ⚠ · 1 ✗") e uma nota cinza com os itens que a empresa não vende · na lista o ✗ fica de fora (DECISÃO de 27/11) · resultado · 27/11/2026 · em teste
- **Cada modo e forma de disputa com uma frase de explicação embaixo** ("Cada item tem o seu vencedor") · o fornecedor iniciante não sabe o que é "aberto e fechado" · dados da disputa · 27/11/2026 · em teste
- **Prazo de esclarecimento nos dados da disputa, com "faltam X dias"** (só quando a análise traz) · mantém a decisão da v1: é o prazo que mais se esquece · dados da disputa · 27/11/2026 · em teste
- **Itens que a empresa não vende, fora de lote, recolhidos no fim ("+ 76 itens que você não vende")**; os de lote ficam no lote, porque atrapalham · a tabela abre com o que importa · itens · 27/11/2026 · em teste
- **Lote com uma linha cinza em cima: "Lote 2 · obriga a fornecer os itens 3 a 5 juntos · você não vende o item 5"** · o motivo da Parcial aparece onde está o problema · itens · 27/11/2026 · em teste
- **Conferência numa gaveta à direita, um requisito por linha: "✓ Atende · Memória RAM · pede: no mínimo 16 GB · seu produto: 16 GB"**, com "ver trecho" (o texto do edital e a fonte) · a tabela continua à vista atrás; o trecho fica a um clique · gaveta · 27/11/2026 · em teste
- **Requisito em ⚠ com "Completar agora": uma pergunta de sim ou não ("Você consegue garantia de mais de 36 meses para o MN‑24?")** · a resposta vale para os próximos editais; no protótipo, só até recarregar · gaveta · 27/11/2026 · **confirmada (DECISÃO de 28/11/2026)**
- **"Analisar profundamente" num edital sem análise abre um aviso com o link para o exemplo de Barra do Garças**; com análise feita, o botão vira "Ver análise profunda" · mostra o valor da função sem fingir que ela roda · título · 27/11/2026 · em teste
- **Barra do Garças: as partes do caso analisado à mão viram abas (Itens · Resumo · Pontos de atenção · Pedidos de cotação · Controle de respostas)**, abrindo em Itens, como os outros editais · a página tem a mesma forma para todo edital; a análise é a parte a mais · página do edital · 27/11/2026 · **confirmada (DECISÃO de 28/11/2026)**
- **Pontos de atenção na mesma peça da conferência: "⚠ Atenção / Prioridade", o assunto, por que importa e "O que fazer:"** · uma peça só para "o que o edital pede e como você está" · Pontos de atenção · 27/11/2026 · **complementada em 28/11/2026**: o ⚠ colorido fica só nos de prioridade (ver "v2 · DECISÃO de 28/11")
- **Gaveta e janela sem animação, como no catálogo** · abrem e fecham na hora; menos coisa para dar errado · gaveta e janela · 27/11/2026 · em teste

## v2 · Telas 3 a 9 (27/11/2026, feitas de uma vez, PEDIDO de 27/11 "todas as telas")

- **Meu Catálogo: quatro números no topo e um cartão por família, com a lista dos produtos** (disponibilidade, ficha, em quantos editais atende) · a família é a forma como o fornecedor pensa o catálogo · Meu Catálogo · 27/11/2026 · em teste
- **"Ficha X% completa" pesa mais o campo que os editais mais pedem** (peso = 1 + itens que pedem o campo) e diz o que falta ("falta: núcleos") · faltar o que nenhum edital pede não deve baixar a ficha como faltar o processador · Meu Catálogo e família · 27/11/2026 · **confirmada (DECISÃO de 28/11/2026)**
- **Disponibilidade em cinza, sem cor** · não é resultado (regra 5); é etiqueta e filtro · catálogo · 27/11/2026 · **confirmada (DECISÃO de 28/11/2026)**
- **Família: uma coluna por campo mínimo da família; campo vazio vira "completar", que pergunta só aquele dado** ("Quantos núcleos tem o processador do NB‑B?") · completar na hora, no lugar onde falta · família · 27/11/2026 · em teste
- **Na tabela da família vai o modelo ("NB-A"); o nome inteiro e a ficha completa ficam na gaveta**, com os editais em que o produto atende · a tabela cabe ao lado do menu · família · 27/11/2026 · em teste
- **Importar em 4 passos (Enviar · Conferir · Resumo · Confirmar), com o indicador de passos em cima** · o mapeamento de colunas é onde a importação costuma dar errado: merece um passo só dele · Importar · 27/11/2026 · em teste
- **"Planilha completa" ou "Só adicionar e atualizar" escolhido no envio; "Arquivar todos" é o padrão para o que saiu**, com "Escolher um a um" marcando na própria lista · arquivar não apaga e dá para desfazer · Importar · 27/11/2026 · em teste
- **Planilha-modelo de verdade para baixar (CSV com ";")** · abre direto no Excel em português · Meu Catálogo e Importar · 27/11/2026 · em teste
- **Primeiro acesso em 3 passos (Região · Catálogo · Alertas), as regiões em cartões, com a cidade no nome** ("Até 100 km de Cuiabá") · o fornecedor reconhece a própria cidade, não um raio abstrato · Primeiro acesso · 27/11/2026 · em teste
- **Configurações numa página só, em três blocos (Região, Alertas por e-mail, Equipe), cada um com o seu "Salvar"** · poucas opções; abas esconderiam o que existe · Configurações · 27/11/2026 · em teste
- **Situação da pessoa ("Ativo", "Convite pendente") em selo cinza** · não é resultado (regra 5); o catálogo usava verde e amarelo · Equipe · 27/11/2026 · **confirmada (DECISÃO de 28/11/2026)**
- **Os itens "Em breve" do menu passaram a abrir a prévia**, com a etiqueta da versão; a prévia fica apagada atrás de um cartão com "Quero ser avisado" · substitui a decisão "os itens Em breve não são links": a prévia mostra o que vem e o clique mede o interesse · menu e prévias · 27/11/2026 · **confirmada (DECISÃO de 28/11/2026)**
- **Página não encontrada com o estado vazio e "Voltar para Editais"** · a mesma imagem e o mesmo jeito do "Nenhum edital nesta aba" · 404 · 27/11/2026 · em teste

## v2 · DECISÃO de 28/11 (revisão das telas 2 a 9)

Regra por trás de quase todas: **cor de status só para o resultado da conferência (✓ ◐ ⚠ ✗)** e **destacar a exceção, não o padrão**.

- **Pontos de atenção: ⚠ colorido só nos 3 de prioridade (primeiro na lista, com "Prioridade" escrito); os outros 10 com o mesmo ícone em cinza** · se as 13 linhas fossem laranja, nenhuma se destacaria · Pontos de atenção · 28/11/2026 · confirmada
- **"Do seu ramo", "Talvez" e "Fora do ramo" em selo cinza** · é classificação dos distribuidores, não resultado; a ordem (do seu ramo primeiro) e o texto já dizem o que importa · Pedidos de cotação · 28/11/2026 · confirmada
- **Tabela de itens do edital vira lista no celular (abaixo de 768 px): um cartão por item, com número e nome, o resultado (ícone + texto), o seu produto e a quantidade e o valor numa linha de metadados** · o link é muito aberto no celular e essa é a tela que prova o produto; as outras tabelas largas (família do catálogo, colunas da importação) continuam rolando para o lado · itens · 28/11/2026 · confirmada
- **Perto dos números do Meu Catálogo, a frase "a ficha pesa mais os campos que os editais mais pedem"** (também na página da família) · sem ela, "2 de 3 campos = 40%" parece erro de conta · Meu Catálogo e família · 28/11/2026 · confirmada
- **A pergunta do "Completar agora" diz onde a resposta fica: "fica salva na ficha do MN‑24"**, sempre com "(No protótipo, só até recarregar a página.)" perto · a resposta é a mesma informação da ficha do produto; nada diz "salvo" sem o rótulo de protótipo · gaveta do item · 28/11/2026 · confirmada
- **O que se faz na tela vale até recarregar** ("completar", disponibilidade, importação, primeiro acesso, configurações) · cada demonstração começa limpa · todas as telas · 28/11/2026 · confirmada
- **Equipe: "3 lugares no seu plano", sem "R$", sem nome do plano e sem forma de cobrança** · preço e planos ainda não validados · Configurações · 28/11/2026 · confirmada
- **Papéis Administrador, Editor e Visualizador** (o molde chama de "Leitor") · são os nomes das Decisões do projeto · Equipe · 28/11/2026 · confirmada
- **Prévia de Inteligência de Mercado com preços vencedores inventados, apagados, e "Valores ilustrativos" no cartão** · preço vencedor é dado público (a regra 9 protege o preço de distribuidor); a nota evita que pareça dado real · prévia · 28/11/2026 · confirmada
- **Primeiro acesso sem item no menu** · no app de verdade aparece uma vez só; nas demonstrações abre-se /primeiro-acesso/ direto ou "Refazer o primeiro acesso" em Configurações · Primeiro acesso · 28/11/2026 · confirmada
- **"Requisitos que eu atendo" fora das Configurações** · a garantia é de cada modelo (`produtos.garantias_meses`, na ficha); ANATEL é do modelo (V2) e amostra é aviso da V1.1 · Configurações · 28/11/2026 · confirmada
- **Processador entre os campos mínimos dos computadores** (marca, modelo ou PN, processador, RAM e armazenamento) · está nas Decisões do projeto · catálogo · 28/11/2026 · confirmada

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

# Acompanhamento do desafio Proceyed

Este arquivo registra o andamento do projeto e deve ser atualizado ao concluir
cada etapa. A especificação oficial permanece em
[`Proceyed_Teste_Tecnico_Front_End_Junior_Pleno.pdf`](./Proceyed_Teste_Tecnico_Front_End_Junior_Pleno.pdf).

## Decisões confirmadas

- [x] Paleta inicial: neutros claros com acento terracota/laranja queimado.
- [x] Projeto React em `react-app/` e cardápio independente planejado em
  `menu-html-js/`.
- [x] Usar mocks temporários enquanto a API REST não for disponibilizada.
- [x] Guardar pedidos simulados em LocalStorage, somente com dados fictícios.
- [x] Nome comercial definido como Saborê; identidade mantém a paleta terracota.

## Concluído

- [x] Análise do PDF, dos requisitos e do esqueleto React/Vite existente.
- [x] Instruções permanentes criadas em
  [`.github/copilot-instructions.md`](../.github/copilot-instructions.md).
- [x] Especificação original organizada em `docs/`.
- [x] Substituição da tela padrão do Vite por uma primeira tela responsiva de
  cardápio React.
- [x] Dados de demonstração de produtos separados da apresentação.
- [x] Busca por nome, filtro por categoria e estado sem resultados.
- [x] Exibição de preços e disponibilidade; bloqueio de produto indisponível.
- [x] Carrinho em memória: adicionar, remover, alterar quantidades e calcular
  o total.
- [x] Validação de lint/build e teste manual da interface em 360, 768 e 1366 px.
- [x] Remoção de imagens e ícones não utilizados do template Vite.
- [x] Identificação do cliente com validação e confirmação de pedido simulada.
- [x] Histórico e comprovantes simulados persistidos localmente; preços registrados
  no pedido e carrinho preservado em falha de gravação.
- [x] Cardápio independente em HTML, CSS e JavaScript, com busca, categorias,
  disponibilidade e carrinho em memória.
- [x] README inicial na raiz com instruções para executar os dois projetos.
- [x] React: feedback visual do carrinho, identificação dos botões por produto,
  aviso de imagem indisponível e melhorias de legibilidade e retorno do foco.
- [x] Detalhes dos produtos com seleção de quantidade inteira, preço atualizado,
  bloqueio de indisponíveis e fechamento acessível por teclado.
- [x] Serviços mock centralizados para clientes, produtos e pedidos conforme os
  recursos e operações do contrato descrito no PDF; estado de carregamento e
  recuperação para o cardápio.
- [x] Revisão de teclado, nomes acessíveis, foco visível e alvos de toque nos
  fluxos principais dos dois projetos.
- [x] README de entrega com execução, arquitetura, UX/UI, limitações, API mock,
  ambiente futuro, evidências visuais e orientação sobre apoio de IA.
- [x] GIFs dos dois projetos demonstrando os fluxos em desktop e celular,
  além da confirmação, do comprovante e do histórico no React.
- [x] Opcionais técnicos: persistência do carrinho independente, favoritos,
  produtos mais pedidos, indicador de quantidade de favoritos e impressão do
  comprovante.
- [x] Créditos das seis imagens registrados com autor e página no Unsplash.
- [x] Identidade Saborê aplicada aos dois projetos, páginas, favicon, README e
  demonstrações animadas.
- [x] READMEs e comandos de validação revisados; texto padrão do Vite removido.
- [x] Versionamento preparado para commit manual: diff validado, remoto
  configurado e dados de demonstração ausentes.
- [x] Configuração da Vercel preparada para publicar React em `/` e o cardápio
  HTML independente em `/menu-html-js/`.
- [x] Deploy gratuito concluído na Vercel: React e HTML publicados e testados.
- [x] Metadados SEO e de compartilhamento concluídos nas duas páginas:
  canonical, Open Graph, Twitter Card, Schema.org, robots e sitemap.
- [x] Imagem social própria do Saborê adicionada para prévias em WhatsApp,
  LinkedIn, Slack e outras plataformas.

## Pendente

- [ ] Fazer uma validação manual final com Narrador: a execução local exigiu
  elevação do Windows. A árvore de acessibilidade, semântica, nomes e focos já
  foram verificados pelo Chromium e pelo inspetor de acessibilidade.

## Próxima etapa

Projeto publicado e pronto para entrega. A validação manual com leitor de tela
pode ser concluída antes de uma publicação comercial. A conexão REST real
permanece fora desta entrega porque nenhuma API foi fornecida.

## Validações registradas

- `npm run lint` — passou após a primeira tela de cardápio.
- `npm run build` — passou após a primeira tela de cardápio.
- Navegador Chromium — busca, filtro, estado vazio, disponibilidade, carrinho e
  total verificados manualmente.
- Larguras 360, 768 e 1366 px — sem overflow horizontal observado na primeira
  tela.
- Finalização simulada — campos obrigatórios e e-mail inválido verificados;
  falha simulada preservou carrinho e formulário, e sucesso exibiu comprovante.
- `node --test src/services/orderService.test.js` — passou para o serviço mock.
- `npm run lint` e `npm run build` — passaram após a finalização simulada.
- Histórico — pedidos e comprovantes verificados após recarregar; falha de
  gravação preservou o carrinho e os dados preenchidos.
- Histórico — sem overflow horizontal observado em 360, 768 e 1366 px.
- Testes do serviço mock, lint e build passaram após a persistência local.
- Cardápio independente — abertura direta do HTML, busca, filtros, carrinho,
  cálculos, teclado e estados de falha de dados/imagem verificados no navegador.
- Cardápio independente — sem overflow horizontal observado em 360, 768 e
  1366 px; sintaxe JavaScript verificada.
- React — testes do serviço mock (4), lint e build passaram após os ajustes.
- React — busca sem resultados e limpeza, validação, confirmação e histórico
  após recarga verificados no navegador com dados fictícios em origem separada.
- React — feedback do carrinho, retorno do foco ao cancelar, remover ou diminuir
  o último item, e ao fechar comprovantes verificados; redução também testada
  com Enter. Falha de imagem simulada manteve o produto utilizável.
- React — sem overflow horizontal observado em 360, 768 e 1366 px com item no
  carrinho. As cores de texto secundário e de destaque têm contraste calculado de
  aproximadamente 7,01:1 e 5,95:1 sobre branco, respectivamente.
- Detalhes de produto — adição de 2 unidades, subtotal, produto indisponível,
  fechamento por Escape e retorno do foco verificados no Chromium. A janela e a
  página permaneceram sem overflow em 360, 768 e 1366 px.
- `node --test src/services/orderService.test.js`, `npm run lint` e
  `npm run build` — passaram após os detalhes de produto.
- Contrato mock — 8 testes de serviços passaram para caminhos da API, clientes,
  produtos e pedidos; lint e build passaram.
- Cardápio React — estado de carregamento visível e finalização pelo serviço de
  cliente/produto/pedido verificados no Chromium, sem erros no console após
  recarga completa.
- Acessibilidade — navegação e árvore semântica verificadas no Chromium. No
  React, o envio inválido move o foco para o primeiro campo, e os retornos do
  formulário, comprovante e carrinho são anunciados com foco visível.
- Acessibilidade — controles de quantidade e remoção medidos em 44 px nos dois
  projetos; busca vazia, limpeza de filtros e remoção do último item testados
  por teclado a 360 px, sem overflow horizontal.
- Documentação — README revisado com comandos atuais, arquitetura, decisões,
  limitações, variáveis preparatórias e cinco GIFs verificados.
- Demonstrações — fluxos reais capturados no Chromium e convertidos para GIF:
  busca, detalhes, carrinho e quantidades. Os GIFs do React foram refeitos sem
  corte, preservando o diálogo completo e o carrinho completo em desktop e
  celular. Um quinto GIF demonstra finalização, comprovante, recarga e reabertura
  pelo histórico; o pedido fictício usado na captura foi removido depois.
- Opcionais — carrinho do cardápio HTML persistido no LocalStorage com validação;
  favoritos persistidos, ranking de mais pedidos baseado no histórico e
  impressão do comprovante implementados no React.
- Opcionais — 11 testes de serviços passaram; favoritos após recarga, carrinho
  HTML após recarga, ranking, estado impresso e três larguras responsivas
  verificados no Chromium.
- Créditos — as seis fotos foram vinculadas a páginas verificáveis do Unsplash,
  com autores registrados no README e URLs também nos arquivos de dados.
- Marca — Saborê aplicado nos dois cabeçalhos, títulos, rodapés e favicons; os
  cinco GIFs do README foram regenerados com a interface final.
- Versionamento — `git diff --check`, `main...origin/main`, configuração do
  remoto e ausência de chaves no LocalStorage de teste verificados.
- Deploy — build da Vercel testado localmente com os dois entregáveis na saída.
- Produção — `https://sabore-brown.vercel.app/` respondeu 200, carregou 6
  produtos e atualizou favoritos; `/menu-html-js/` respondeu 200 e restaurou o
  carrinho após recarga.
- Metadados — build final verificará as tags e a imagem social em ambas as
  páginas; `robots.txt` e `sitemap.xml` serão servidos na raiz pública.
- Leitor de tela — a árvore exposta pelo navegador foi inspecionada com os
  principais controles identificados; a ativação do Narrador foi bloqueada pelo
  Windows por exigir elevação.

## Como manter este status

Atualizar as caixas e as validações deste arquivo ao final de cada etapa.
Registrar como concluído somente o que foi implementado e efetivamente
verificado; anotar aqui novas decisões aprovadas e pendências descobertas.

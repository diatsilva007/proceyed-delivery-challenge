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
- [ ] Nome comercial e identidade final ainda não definidos.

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

## Pendente

- [ ] Definir nome comercial e identidade visual final, caso desejado.
- [ ] Avaliar persistência do carrinho, que continua apenas em memória.
- [ ] Validar acessibilidade, fluxos completos e responsividade após as próximas
  implementações.
- [ ] Completar o README de entrega, conferir créditos das imagens e adicionar
  screenshots.
- [ ] Preparar o versionamento Git e a entrega conforme orientação do
  recrutamento.

## Próxima etapa

Revisar os fluxos completos dos dois projetos, acessibilidade e requisitos do
desafio. A persistência do carrinho é uma melhoria opcional a avaliar depois dos
requisitos obrigatórios.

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

## Como manter este status

Atualizar as caixas e as validações deste arquivo ao final de cada etapa.
Registrar como concluído somente o que foi implementado e efetivamente
verificado; anotar aqui novas decisões aprovadas e pendências descobertas.

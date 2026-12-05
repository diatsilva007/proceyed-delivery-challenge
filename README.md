# Proceyed Delivery Challenge

Projeto de demonstração de delivery para o desafio técnico Front-End da
Proceyed. A especificação está em
[docs/Proceyed_Teste_Tecnico_Front_End_Junior_Pleno.pdf](docs/Proceyed_Teste_Tecnico_Front_End_Junior_Pleno.pdf)
e o andamento em [docs/STATUS.md](docs/STATUS.md).

## Projetos

- `react-app/`: aplicação React com cardápio, detalhes dos produtos, seleção
  de quantidade, carrinho, identificação, confirmação, histórico e comprovante
  simulados.
- `menu-html-js/`: cardápio independente com HTML, CSS e JavaScript puro,
  busca, categorias e carrinho. Não depende da aplicação React.

## Como executar

### Aplicação React

É necessário Node.js compatível com Vite 8: versão 20.19 ou superior da série
20, ou versão 22.12 ou superior. Na pasta `react-app`, execute:

```sh
npm install
npm run dev
```

Abra o endereço apresentado pelo Vite. Para validar o projeto:

```sh
npm run lint
npm run build
node --test src/services/orderService.test.js
```

### Cardápio independente

Abra `menu-html-js/index.html` em um navegador com JavaScript habilitado. Não é
necessário instalar pacotes ou iniciar a aplicação React.

## Dados, limitações e recursos

- Os produtos e pedidos são fictícios. Não há API real, pagamento nem entrega.
- No React, pedidos simulados são armazenados no LocalStorage do navegador,
  sem proteção de dados. Use apenas informações fictícias. O carrinho não
  persiste após recarregar a página.
- No cardápio independente, o carrinho também fica apenas em memória.
- As imagens de demonstração são carregadas do [Unsplash](https://unsplash.com/)
  e precisam de conexão à internet; o React mostra um aviso quando uma imagem
  não carrega. As URLs estão nos arquivos de dados;
  os créditos individuais e a adequação das imagens à entrega final ainda
  precisam ser conferidos.
- Uma integração REST real, configuração de URL da API e modo conectado ainda
  não foram implementados. Os mocks estão organizados segundo os recursos do
  PDF — clientes em `/api/clientes`, produtos em `/api/produtos` e pedidos em
  `/api/pedidos` — mas não realizam requisições HTTP. Os serviços simulam atraso,
  erros de recurso inexistente e validação final de produto e quantidade.
- Clientes simulados ficam em memória durante a sessão. Uma cópia dos dados
  fictícios informados é registrada junto com o pedido no LocalStorage.
- As capturas de tela e a revisão final de acessibilidade permanecem pendentes.

## Apoio de IA

O desenvolvimento utilizou GitHub Copilot como apoio à análise e implementação.
As decisões e o código devem ser revisados e compreendidos pelo candidato.

# Saborê — Proceyed Delivery Challenge

Aplicação Saborê, um delivery fictício desenvolvido para o desafio técnico Front-End
Júnior/Pleno da Proceyed. A especificação oficial está em
[docs/Proceyed_Teste_Tecnico_Front_End_Junior_Pleno.pdf](docs/Proceyed_Teste_Tecnico_Front_End_Junior_Pleno.pdf)
e o andamento em [docs/STATUS.md](docs/STATUS.md).

## Produção

- Aplicação React: https://sabore-brown.vercel.app/
- Cardápio HTML independente: https://sabore-brown.vercel.app/menu-html-js/

O projeto utiliza o plano Hobby gratuito da Vercel e redeploya automaticamente
a partir da branch `main`.

As páginas incluem Open Graph, Twitter Card, imagem social, canonical,
Schema.org, `robots.txt` e `sitemap.xml`, otimizando prévias no WhatsApp,
LinkedIn, Slack e outras plataformas.

## Entregáveis

### React

`react-app/` contém a jornada principal:

- catálogo com busca, categorias, disponibilidade e estado vazio;
- detalhes do produto e seleção de quantidade;
- carrinho em memória com subtotal e total;
- identificação do cliente e validação de nome, telefone, e-mail e endereço;
- confirmação simulada, histórico e comprovante;
- estados de carregamento, sucesso e erro;
- persistência demonstrativa dos pedidos no LocalStorage;
- favoritos persistidos localmente e ranking de produtos mais pedidos;
- impressão limpa do comprovante;
- navegação por teclado, foco visível e alvos de toque confortáveis.

### Cardápio HTML/CSS/JavaScript

`menu-html-js/` é independente do React e inclui:

- carregamento dos produtos a partir de um array local;
- renderização dinâmica e segura;
- busca e filtro por categoria sem recarga;
- carrinho, quantidades e cálculo de total;
- persistência validada do carrinho no LocalStorage;
- produtos indisponíveis, falhas de imagem e lista vazia;
- HTML semântico, foco visível e feedback de ações.

## Como executar

### React

Pré-requisito: Node.js 20.19+ ou 22.12+.

```sh
cd react-app
npm install
npm run dev
```

Abra o endereço informado pelo Vite.

Validações disponíveis:

```sh
npm run lint
npm run build
node --test src/services/*.test.js
```

O projeto não precisa de variáveis para funcionar em modo mock. O arquivo
`react-app/.env.example` apenas prepara nomes para uma futura integração REST;
ele não habilita chamadas HTTP.

### Vercel

O projeto possui configuração gratuita na Vercel. Ao importar este repositório:

- mantenha o diretório raiz do projeto;
- use a branch `main`;
- não configure variáveis de ambiente para o modo mock.

A página principal é publicada na raiz e o cardápio independente fica em
`/menu-html-js/`. O arquivo `scripts/prepare-vercel.mjs` copia o projeto HTML
para a saída estática durante o build.

### Cardápio independente

Abra `menu-html-js/index.html` diretamente em um navegador. Não são necessários
servidor, instalação de dependências ou execução do React.

## Decisões de UX/UI

- Layout mobile-first, validado em larguras aproximadas de 360, 768 e 1366 px.
- Paleta de neutros claros com terracota como acento; não representa uma
  identidade comercial definitiva.
- Preço, disponibilidade e carrinho recebem destaque visual.
- A quantidade é inteira e nunca menor que 1 nos detalhes ou no carrinho.
- As ações informam o resultado de forma visível e por `aria-live`.
- Janelas e seções retornam o foco ao ponto de origem ao serem fechadas.
- Textos de erro não dependem apenas de cor.
- Imagens mantêm proporção e possuem alternativa informativa; falhas exibem um
  aviso sem impedir o uso do produto.

## Arquitetura

```text
react-app/src/
  components/       componentes visuais e fluxos
  data/             produtos demonstrativos
  services/         acesso mock a clientes, produtos e pedidos
  App.jsx           composição e estado principal
menu-html-js/
  css/              estilos independentes
  js/               dados e lógica em JavaScript puro
docs/
  demos/            demonstrações animadas em desktop e celular
```

Os serviços mock seguem os recursos descritos no desafio:

- clientes: `/api/clientes`;
- produtos: `/api/produtos`;
- pedidos: `/api/pedidos`.

Isso organiza o mesmo contrato esperado por uma futura API, mas não significa
que exista integração HTTP. Nenhuma API ou formato JSON oficial foi fornecido.

## Dados e limites

- Produtos, clientes e pedidos são fictícios.
- Não há pagamento, entrega, rastreamento, autenticação nem backend real.
- No React, pedidos são salvos apenas neste navegador, sem proteção apropriada
  para dados pessoais. Use somente informações fictícias.
- O carrinho da aplicação React permanece em memória. O carrinho independente
  é persistido no LocalStorage deste navegador.
- Preços e disponibilidade são validados pelo serviço mock no momento da
  confirmação. Em uma API real, essa validação deve continuar no servidor.
- Imagens são carregadas do Unsplash e dependem de internet. As URLs estão nos
  arquivos de dados e os créditos verificáveis constam abaixo.

## Créditos das imagens

| Produto | Fotógrafo | Fonte |
| --- | --- | --- |
| Clássico da casa | Adam Bartoszewicz | [Unsplash](https://unsplash.com/photos/vdkyWisomns) |
| Pizza da horta | Ivan Torres | [Unsplash](https://unsplash.com/photos/MQUqbmszGGM) |
| Batata crocante | Mitchell Luo | [Unsplash](https://unsplash.com/photos/ChXHveqrb28) |
| Salada colorida | Anna Pelzer | [Unsplash](https://unsplash.com/photos/IGfIGP5ONV0) |
| Brownie da casa | Pushpak Dsilva | [Unsplash](https://unsplash.com/photos/2UeBOL7UD34) |
| Limonada natural | Francesca Hotchin | [Unsplash](https://unsplash.com/photos/p5EiqkBYIEE) |

As fotos permanecem sujeitas à licença do Unsplash. A identidade comercial foi
definida como Saborê para esta entrega, mantendo a paleta terracota previamente
aprovada.

## Demonstrações

### React — desktop

![Demonstração da aplicação React em desktop](docs/demos/react-desktop.gif)

### React — celular

![Demonstração da aplicação React em celular](docs/demos/react-mobile.gif)

### React — confirmação e histórico

![Demonstração de confirmação, comprovante e histórico no React](docs/demos/react-history.gif)

### HTML — desktop

![Demonstração do cardápio HTML em desktop](docs/demos/html-desktop.gif)

### HTML — celular

![Demonstração do cardápio HTML em celular](docs/demos/html-mobile.gif)

## Validação registrada

Detalhes executados e limitações estão em [docs/STATUS.md](docs/STATUS.md).
Incluem testes dos serviços, lint, build, fluxos no Chromium, teclado,
responsividade e ausência de overflow em 360, 768 e 1366 px.

## Apoio de IA

GitHub Copilot apoiou a análise dos requisitos e a implementação. O candidato
deve revisar, compreender e conseguir explicar o código e as decisões adotadas.

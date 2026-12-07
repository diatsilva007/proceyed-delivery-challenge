# Saborê — aplicação React

Aplicação principal do desafio Proceyed, construída com React 19, Vite 8,
JavaScript ES6+, CSS e Lucide React.

## Executar

Pré-requisito: Node.js 20.19+ ou 22.12+.

```sh
npm install
npm run dev
```

## Validar

```sh
npm run lint
npm run build
node --test src/services/*.test.js
```

## Dados e persistência

- Produtos, clientes e pedidos são fictícios.
- O carrinho fica apenas em memória e é perdido ao recarregar.
- Pedidos e favoritos são salvos no LocalStorage deste navegador.
- Use somente dados fictícios; o LocalStorage não protege informações pessoais.
- Falhas de leitura ou gravação são informadas e não apagam o estado atual.
- Não há API, pagamento, entrega ou autenticação real.

O README principal contém a arquitetura completa, créditos, decisões de UX,
limitações e demonstrações: [../README.md](../README.md).

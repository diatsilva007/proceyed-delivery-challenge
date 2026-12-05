# React + Vite

## Estado da demonstração

O cardápio usa dados fictícios locais. A identificação do cliente e a
confirmação são simuladas pelo serviço `src/services/orderService.js`: não há
API, pagamento ou entrega real. Use apenas dados fictícios no formulário.
O carrinho e o comprovante ficam somente em memória e são perdidos ao
recarregar a página; o histórico persistente ainda não foi implementado.

Para executar, use `npm install` e depois `npm run dev` na pasta `react-app`.
Para verificar o código, execute `npm run lint` e `npm run build`.
Para testar o serviço simulado, execute `node --test src/services/orderService.test.js`.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

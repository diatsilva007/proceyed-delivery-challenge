# Proceyed Delivery Challenge — Copilot Instructions

## Requirements and scope

- Treat `docs/Proceyed_Teste_Tecnico_Front_End_Junior_Pleno.pdf` as the source of truth for challenge requirements.
- Keep the solution focused on the customer-facing front end for a single food establishment.
- Do not implement payment processing, real authentication, delivery tracking, or an administrative system unless explicitly requested.
- Do not invent business rules. When a requirement is unclear, surface the ambiguity and ask before making a consequential choice.
- Keep the React application and the standalone menu independent; do not make either depend on the other's runtime or business logic.

## React application

- Work in `react-app/` using React, Vite, and JavaScript ES6+.
- Do not introduce TypeScript or additional dependencies without the user's approval and a clear reason.
- Use functional components and Hooks. Keep components and state responsibilities clear, and avoid unnecessary abstractions.
- Use React Router DOM for navigation and Context API only for state that is genuinely shared, such as the cart.
- Keep product data separate from presentation. Centralize API and mock access in services.
- If the REST API is unavailable, use clearly identified mock data that follows the documented contract; do not describe mocks as a real integration.
- Handle loading, success, empty, and error states. Preserve the cart when order submission fails.
- Treat LocalStorage as demonstration persistence only; handle read/write failures and never store credentials or sensitive data.

## Standalone HTML menu

- Work in `menu-html-js/` using semantic HTML5, CSS3, and plain JavaScript.
- Do not use React or another UI framework in this project.
- Keep its product data, styles, and application logic organized and independent from `react-app/`.
- Render user-facing content safely; prefer DOM APIs and `textContent` over injecting untrusted strings as HTML.

## UI, CSS, and accessibility

- Use a mobile-first responsive layout and validate at approximately 360px, 768px, and 1366px.
- Keep typography, color, spacing, buttons, inputs, cards, and feedback consistent across screens.
- Do not select or change a commercial name or final visual identity without the user's approval.
- Use semantic elements, associated form labels, useful image alt text, visible keyboard focus, sufficient contrast, and keyboard-accessible controls.
- Do not use emoji as interface icons; use the installed Lucide React package in the React app when appropriate.

## Code quality and validation

- Follow the existing project structure and JavaScript conventions. Avoid unrelated edits, duplicated business logic, and comments that merely restate the code.
- Do not disable lint rules just to silence warnings.
- For meaningful changes, run the relevant checks from `react-app/`, including `npm run lint` and `npm run build`, and report their actual results.
- Test the affected user flows and responsive behavior; do not claim unrun tests passed.
- Never create commits unless the user explicitly authorizes them.

## Documentation and communication

- Keep the root README accurate about setup, commands, completed features, mock/API mode, limitations, and screenshots.
- Document the use of AI briefly in the final delivery notes, as requested by the challenge.
- Explain the purpose and key decisions of changes so the user can understand and present the implementation.
- Ask for approval before consequential architecture, dependency, commercial identity, or structural decisions.

# Fintech – Cadastrar receita

Tela de cadastro de receitas do projeto Fintech (FIAP – 1TDS, Fase 4).

## Como abrir

Abra o arquivo `dist/index.html` no navegador (duplo clique). Não é necessário instalar nada.

## Tecnologias

- HTML5 semântico
- Tailwind CSS v4 (CLI)
- JavaScript criado para automaticamente processar o valor adicionado ao campo Valor, e identificar se é mil, dez mil, um milhao e etc.

## Estrutura

- `dist/` – versão final: HTML, CSS gerado pelo Tailwind e JS
- `src/input.css` – configuração do Tailwind (tema e classes com `@apply`)

## Para editar os estilos

```bash
npm install
npm run build
```
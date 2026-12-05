# AGENTS.md

A todo app that people outside engineering watch being built, ticket by ticket. Every PR is read by
someone who doesn't write code, so keep each change **small and readable**: the fewest files that do
the ticket, plain names, no clever abstractions.

## Stack

Vite, React and TypeScript, with todos kept in the browser's `localStorage`. The app is static:
no backend, no database, no calls to an AI model or any other API, so it needs no keys or secrets.

## Tests

Vitest with React Testing Library, as the **tight** loop: the whole suite runs in under 30 seconds.
Test through the components, as a person uses the app. Browser tests (Playwright, Cypress) stay out.

While building, run only the test files you touched; run `npm run build && npm test` once at the end.

## Setup

`npm run factory:setup` installs everything an agent needs; keep it equal to `npm ci`.

# SASS Starter Kit

This is a starter kit for building Svelte applications with SASS, Vite, and other modern tools.

## Build/Lint/Test Commands

- **Build**: `pnpm run build`
- **Dev**: `pnpm run dev`
- **Lint**: `pnpm run lint` (Prettier + ESLint)
- **Format**: `pnpm run format` (Prettier)
- **Type check**: `pnpm run check` (SvelteKit sync + svelte-check)
- **All tests**: `pnpm run test` (unit + e2e)
- **Unit tests**: `pnpm run test:unit` (Vitest)
- **Single unit test**: `npx vitest run path/to/file.spec.js -t "test name"`
- **E2E tests**: `pnpm run test:e2e` (Playwright)

## Code Style Guidelines

- **Formatting**: Prettier (tabs, single quotes, no trailing commas, 100 width)
- **Linting**: ESLint (recommended for JS/Svelte/Storybook)
- **Types**: TypeScript strict mode
- **Svelte**: Svelte 5 runes syntax ($props, $derived)
- **Imports**: Absolute from roots, group stdlib/third-party/local, sort A-Z
- **Naming**: PascalCase components, camelCase vars/functions, kebab-case files
- **Package manager**: pnpm
- **Testing**: Vitest (unit), Playwright (e2e)</content>

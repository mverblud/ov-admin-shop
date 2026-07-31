# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # start dev server
npm run build        # type-check + build for production
npm run test:unit    # run unit tests with Vitest
npm run lint         # oxlint then eslint (both with --fix)
npm run format       # prettier format src/
```

Run a single test file:
```bash
npx vitest run src/path/to/file.spec.ts
```

## Architecture

Vue 3 + Vite shop frontend that consumes a backend API (`VITE_OV_API_URL`). Key libraries: Vue Router, Pinia, TanStack Query (vue-query), Axios, Tailwind CSS.

### Module structure

Code lives under `src/modules/`, split by domain:

- **`shop/`** — layout, navigation, and page-level views. `ShopLayout.vue` wraps `TopMenu` + `<router-view>` + `CustomFooter`. Views import from the `products` module directly.
- **`products/`** — product domain logic: interfaces, actions (API calls), and display components (`ProductList`, `ProductCard`).

### Data fetching pattern

API calls are plain `async` functions in `actions/` files, exported through an `index.ts` barrel. Views consume them via TanStack Query's `useQuery`. Example:

```ts
// actions/get-products.action.ts
export const getProductsAction = async (page = 1, limit = 10) => { ... }

// view
const { data } = useQuery({ queryKey: ['products', { page: 1 }], queryFn: getProductsAction })
```

The axios instance (`src/api/ovApi.ts`) reads `VITE_OV_API_URL` from env; the bearer token is read per-request from `localStorage` (set on login), not from an env var.

### Path alias

`@` maps to `src/` — use it for all cross-module imports.

### Linting

Two-stage: oxlint runs first (fast, correctness rules), then ESLint (vue + typescript rules). Prettier handles formatting separately. `npm run lint` runs both in sequence.

### Environment variables

Copy `.env` and set:
- `VITE_OV_API_URL` — backend base URL (default `http://127.0.0.1:3005`)
- `VITE_STAGE` — `DEV` | `PROD`

`.env.production` holds the production API URL used by the GitHub Pages deploy workflow (`.github/workflows/deploy.yml`).

### Duplicate action file

`src/modules/shop/products/get-products.action.ts` duplicates `src/modules/products/actions/get-products.action.ts` with a slightly different endpoint path. The canonical one is under `modules/products/actions/`; views should import from there.

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

"Namaste Food" — a Namaste React course assignment: a Swiggy-style food ordering SPA (restaurant list → restaurant menu → cart) built on live Swiggy data. Plain JavaScript (no TypeScript), no linter configured.

Stack: Vite 8, React 19, React Router 8, Redux Toolkit + react-redux, Tailwind CSS 4, Vitest 5 + Testing Library (jsdom).

## Commands

```bash
npm run dev        # Vite dev server (also: npm start)
npm run build      # production build to dist/
npm run preview    # serve the build (Swiggy proxy works here too)
npm test           # vitest run (all tests once)
npm run test:watch
npm run coverage

npx vitest run src/components/__tests__/Header.test.jsx   # single file
npx vitest run -t "Should load the login button"           # single test by name
```

## Architecture

**Entry:** `src/main.jsx` creates the router (`createBrowserRouter`) and renders it. `AppLayout` wraps every route in the Redux `<Provider>` and `UserContext.Provider`, then renders `<Header />` + `<Outlet />`. `Contact` and `Groceries` are lazy-loaded with `Suspense`.

**Swiggy data flow — the fragile part of the app:**
- Swiggy's APIs send no CORS headers and reject requests without a browser User-Agent, so the browser never calls swiggy.com directly. Code fetches relative `/swiggy/...` URLs; the proxy in `vite.config.js` (`server.proxy` and `preview.proxy`) forwards them to `https://www.swiggy.com/...` and injects a User-Agent. This only exists for `vite dev`/`vite preview` — a static deploy would need its own proxy.
- URLs live in `src/utils/constants.js`. Restaurant list uses `/dapi/restaurants/list/v5`. The menu uses `/mapi/menu/pl` (mobile API) because `/dapi/menu/pl` is behind an AWS WAF JS challenge (returns empty 202).
- Fetching is in custom hooks (`src/utils/useFetchBody.js`, `useFetchRestaurantMenu.js`); parsing of the response happens in the components (`Body.jsx`, `RestaurantMenu.jsx`).
- Swiggy reorders `data.cards` often. Never index cards by position — locate them by `card.card["@type"]` or by shape (e.g. `gridElements.infoWithStyle.restaurants`, `groupedCard`). Menu categories come in two types: `...food.v2.ItemCategory` (has `itemCards`) and `...food.v2.NestedItemCategory` (has `categories[].itemCards`); `RestaurantMenu` flattens both into `{ card: { card: { title, itemCards } } }` for `RestaurantCategory`.
- Prices are in paise (divide by 100); item price may be in `price` or `defaultPrice`. Images are `CDN_URL + cloudinaryImageId/imageId`.

**State:**
- Redux store (`src/utils/appStore.js`) has a single `cart` slice (`cartSlice.js`: `addItem`, `removeItem`, `clearCart`). `ItemList` dispatches `addItem` with the whole Swiggy item card; `Cart` re-renders those via `ItemList` with `isAddDisabled`.
- `UserContext` holds `loggedInUser`/`setUsername` (set in `AppLayout`, edited from `Body`).

## Conventions

- Files containing JSX must use the `.jsx` extension (Vite won't parse JSX in `.js`).
- React Router v8 has no `react-router-dom` package: import from `react-router`; `RouterProvider` comes from `react-router/dom`.
- Tailwind v4 is configured CSS-first (`src/index.css` → `@import "tailwindcss"` via `@tailwindcss/vite`); there is no `tailwind.config.js`. Use v4 class names (e.g. `rounded-xs`, not the v3 `rounded-sm`).
- Tests live in `src/components/__tests__/`, use Vitest globals (`describe`/`it`/`expect` without imports), and get jest-dom matchers from `vitest.setup.js`. Components using `Link`/`useNavigate`/`useSelector` must be wrapped in `BrowserRouter` + Redux `Provider` (see `Header.test.jsx`). Fixture data is in `src/components/mocks/`.
- Several components (`About`, `UserClass`, `User`, `StateVsProps`, `Sum`) are course-learning exercises (class components, lifecycle logging) rather than product features.

# Namaste Food

A Swiggy-style food ordering app: restaurant list, restaurant menu and cart, running on live Swiggy data. Built while working through the Namaste React course, then extended with tests and a set of state-management exercises.

## Stack

React 19, React Router 8, Redux Toolkit, Tailwind CSS 4, Vite 8, Vitest with Testing Library.

## Run it

```bash
npm install
npm run dev
```

The app only works through `vite dev` or `vite preview`. Swiggy's API sends no CORS headers, so the Vite proxy in `vite.config.js` forwards `/swiggy/*` requests to swiggy.com. A static deploy would need its own proxy.

## What is in here

- **The app** (`src/components`, `src/utils`): restaurant list and menu fetched through custom hooks, a cart in a Redux Toolkit slice, lazy-loaded routes, and an online/offline check.
- **Parsing that survives API changes:** Swiggy reorders its response often, so cards are found by type and shape, never by position.
- **Tests** (`src/components/__tests__`, `src/utils/__tests__`): component and reducer tests.
- **Exercises** (`src/exercises`): seven steps from `useReducer` to Redux Toolkit, including writing `createStore` from scratch. Each has a spec and a test suite. These are practice work in progress, so `npm test` fails until they are finished. To run only the app's tests:

```bash
npx vitest run src/components src/utils
```

This is a learning project and is not affiliated with Swiggy.

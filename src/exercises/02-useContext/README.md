# 02 · useContext: a theme context from scratch

**Goal:** create a context, provide it, consume it, and see how default values and nested
providers behave.

## Part A: `ThemeContext.jsx`

1. `ThemeContext`: create it with `createContext(null)`. `null` means "no provider above me".
2. `ThemeProvider({ initialTheme = 'light', children })` keeps `theme` in `useState` and provides
   `{ theme, toggleTheme }`. `toggleTheme` switches between `'light'` and `'dark'`.
3. `useTheme()` is a custom hook that reads the context. If no provider is above it, it must
   `throw new Error('useTheme must be used within a ThemeProvider')`. This is the standard
   pattern for catching a missing provider early.

## Part B: `ThemeWidgets.jsx`

- `ThemeToggle`: a button with the text **"Switch to dark mode"** when the theme is light, and
  **"Switch to light mode"** when it is dark. Clicking it calls `toggleTheme`.
- `ThemedBox`: renders `<p>Current theme: {theme}</p>`. Bonus: apply Tailwind classes such as
  `bg-white` / `bg-slate-800 text-white` based on the theme.
- `Greeting`: reads the **app's existing** `UserContext` (`src/utils/UserContext.js`) and renders
  `<p>Hello, {loggedInUser}</p>`.

## What the tests check (and the concept behind each)

| Test | Concept |
|------|---------|
| toggle flips theme for every consumer | one provider, many consumers |
| `initialTheme="dark"` | props seed provider state |
| two sibling providers are independent | each provider is its own scope |
| `useTheme` outside a provider throws | a `null` default plus a guard hook |
| `Greeting` without a provider shows `thesidagrawal` | the `createContext` default is used **only** when no provider exists |
| nested `UserContext.Provider`s, inner one wins | the nearest provider wins |

## Bonus
- In React 19, `<ThemeContext value={...}>` works as a provider (no `.Provider` needed), and
  `use(ThemeContext)` can replace `useContext`. Unlike `useContext`, `use` can be called
  conditionally. Try both.
- Every render of `ThemeProvider` creates a new `{ theme, toggleTheme }` object, so every
  consumer re-renders. Fix it with `useMemo` and `useCallback`. When does this matter?

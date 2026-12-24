# 07 · Wire it into the real app (open-ended, no tests)

Use what you built in the actual Namaste Food app. Write your own tests as you go. Copying the
patterns from the exercise tests is fine.

## Redux
1. **Register the favourites slice in the real store.** Move or copy `favouritesSlice.js` into
   `src/utils/`, add it to `appStore.js`, and turn `appStore.js` into a `makeStore` factory
   (keep a default instance for `main.jsx`). Update `Header.test.jsx` so each test gets a fresh
   store.
2. **♥ on every restaurant card.** Add `FavouriteButton` to `RestaurantCard`. Clicking the heart
   must not open the restaurant: think about where the `<Link>` is and `e.preventDefault()` /
   `e.stopPropagation()`.
3. **A `/favourites` route** that lists favourites, plus a "Favourites (N)" link in the Header.
4. **Cart polish.** Add +/− buttons per row (the slice already has `addItem`/`removeItem`) and a
   bill total. Remember that prices are paise, and that the price is in `price` **or**
   `defaultPrice`. Compute the total with `createSelector`, not inline in the component.
5. **Delete the `useEffect` that logs `cartItems` in `Header.jsx`** and explain why its empty
   dependency array made it log a stale value.

## Context + useReducer
6. **Real login state.** The Header's Login/Logout button is local `useState`, so nothing else in
   the app knows about it. Replace it with an `AuthContext` driven by `useReducer`
   (`loggedIn` / `loggedOut` actions, `{ status, user }` state) provided in `AppLayout`. Show the
   username only when logged in. Split state and dispatch contexts as in exercise 03.
7. **Theme.** Drop your `ThemeProvider` from exercise 02 into `AppLayout`, put the toggle in the
   Header, and use Tailwind's `dark:` variant. (In v4 you need
   `@custom-variant dark (&:where(.dark, .dark *));` in `index.css` to switch on a class.)

## Reflect
- For each piece of state in the app, would you keep it in local state, context, or Redux? Why?
  (Cart, favourites, theme, logged-in user, search text in `Body`, which accordion is open in
  `RestaurantMenu`.)

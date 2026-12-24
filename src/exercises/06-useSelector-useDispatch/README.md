# 06 · useSelector and useDispatch: connect components to the store

**Goal:** read from and write to the Redux store from components. This uses the slice and
`makeStore` from exercise 05, so finish that one first.

Everything goes in `Favourites.jsx`:

| component | reads (`useSelector`) | writes (`useDispatch`) | renders |
|-----------|-----------------------|------------------------|---------|
| `FavouriteButton({ restaurant })` | `selectIsFavourite` | `toggleFavourite({ id, name })` | `<button aria-label={`Favourite ${name}`} aria-pressed={isFav}>` showing ♥ or ♡ |
| `FavouritesCount` | `selectFavouriteCount` | none | **`Favourites: N`** |
| `FavouritesList` | `selectFavourites` | `clearFavourites()` | **`No favourites yet`** when empty; otherwise a `<ul>` of names plus a **"Clear favourites"** button |
| `CartCount` | `state.cart.itemList` | none | **`Cart: N items`** (sum of quantities, like the Header) |

`restaurant` is shaped like `{ id, name }`. Pass `{ id, name }` through, not the whole object.

Things to get right (the tests check them):
- Pass `selectIsFavourite` an inline selector: `useSelector((state) => selectIsFavourite(state, restaurant.id))`.
- **Select the smallest piece you need.** `useSelector(state => state)` "works" but re-renders
  on *every* dispatch. One test dispatches a cart action and checks that `FavouritesCount` did
  **not** re-render.
- A selector that builds a new array or object (`state.favourites.restaurants.map(...)`) on each
  call makes `useSelector` see a "change" on every dispatch, and React-Redux warns about it in
  development. Return existing references, or use `shallowEqual` / `createSelector`.

## Testing note
The tests render with `<Provider store={makeStore()}>`, which gives each test a fresh store.
Compare that with the shared `appStore` in `Header.test.jsx`.

## Bonus
- Make hooks with types bound once (`useAppSelector`/`useAppDispatch`). In plain JS this is just
  a re-export, but it gives you one place to add logging.
- Use `useStore()` to read state without subscribing. When would that be the right call?

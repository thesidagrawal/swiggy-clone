# 05 · Redux Toolkit: a slice and a store from scratch

**Goal:** do what you hand-wrote in 03 and 04 again, the RTK way. Write a new `favourites` slice
and a store factory that combines it with the app's existing `cart` slice.

## Part A: `favouritesSlice.js`

State: `{ restaurants: [{ id, name }] }`

Use `createSlice` with `name: 'favourites'`, so action types are `favourites/...`.

| reducer            | payload        | effect                                                  |
|--------------------|----------------|---------------------------------------------------------|
| `toggleFavourite`  | `{ id, name }` | add it if not present, remove it (by `id`) if present   |
| `clearFavourites`  | none           | empty the list                                          |

Write the reducers with "mutating" code (`push`, `splice`). Immer turns that into immutable
updates. Then answer: why does `state = []` **not** work inside a reducer, while
`return { restaurants: [] }` or `state.restaurants = []` does?

Export `toggleFavourite` and `clearFavourites` as named exports, and the reducer as the
default export.

Selectors take the **root** state (`{ cart, favourites }`):
- `selectFavourites(state)` → the array
- `selectFavouriteCount(state)` → its length
- `selectIsFavourite(state, id)` → boolean

## Part B: `store.js`

Export `makeStore(preloadedState)`. It calls `configureStore` with
`reducer: { cart: cartReducer, favourites: favouritesReducer }` (`cartReducer` comes from
`src/utils/cartSlice.js`) and passes `preloadedState` through.

Why a factory instead of a singleton like `src/utils/appStore.js`? Each test (and each SSR
request) gets a **fresh** store, so state can't leak between tests. Look at
`src/components/__tests__/Header.test.jsx`: all three tests share `appStore`. That works only
because none of them changes the cart.

## Bonus
- Add `selectFavouriteNames` with `createSelector` and check that it returns the same array
  reference when called twice with the same state.
- Add a `prepare` callback so `toggleFavourite(restaurant.info)` keeps only `{ id, name }` from a
  full Swiggy `info` object.
- Add a `createAsyncThunk` that fetches the restaurant list and stores names in an
  `extraReducers` builder, with `pending`/`fulfilled`/`rejected` status.

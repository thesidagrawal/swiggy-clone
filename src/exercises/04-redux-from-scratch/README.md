# 04 · Redux from scratch: write `createStore` yourself

**Goal:** see that Redux at its core is about 30 lines: a variable, a reducer, and a list of
listeners. After this, `configureStore` and `react-redux` stop looking like magic.

No React and no libraries here. Everything is in `createStore.js`.

## `createStore(reducer, preloadedState)`

Return `{ getState, dispatch, subscribe }`:

- On creation, dispatch `{ type: '@@redux/INIT' }` so that reducers with a default parameter
  (`state = initial`) fill in their initial state. If `preloadedState` is given, it wins.
- `getState()` returns the current state.
- `dispatch(action)`:
  - throws `Error('Actions must be plain objects')` when `action` isn't a plain object
    (`typeof action === 'object' && action !== null && !Array.isArray(action)` is enough)
  - throws `Error('Actions must have a type')` when `action.type` is `undefined`
  - runs `state = reducer(state, action)`, then calls **every** listener, and returns `action`
- `subscribe(listener)` registers a listener and returns an `unsubscribe` function. Calling it
  twice must be harmless.

## `combineReducers({ key: reducer, ... })`

Returns a single reducer that calls each child reducer with `state[key]` and builds
`{ key: newChildState, ... }`. Two details:
- each child reducer sees only its own slice of state
- if no child state changed (`===`), return the **same** state object. `react-redux` relies on
  reference equality to skip re-renders.

## Bonus
- Write `applyMiddleware`-lite: `createStore(reducer, preloaded, enhancer)`, and a logger
  middleware `store => next => action => { console.log(action); return next(action); }`.
- Write a thunk middleware in 3 lines: if `action` is a function, call it with
  `(dispatch, getState)`.
- Write a tiny `useSelector` using `useSyncExternalStore(store.subscribe, () => selector(store.getState()))`.
  That's essentially what `react-redux` does.

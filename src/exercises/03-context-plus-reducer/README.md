# 03 · Context + useReducer: Redux without Redux

**Goal:** combine 01 and 02 into an app-wide store: a reducer for the logic and context to
pass it down. This is what Redux does for you, so build it by hand once.

## Part A: `CartContext.jsx`

State: `{ items: [{ id, name, price, quantity }] }`. Prices are whole rupees here (no paise).

`cartReducer(state, action)`:

| action                                   | effect                                                     |
|------------------------------------------|------------------------------------------------------------|
| `{ type: 'added', item: { id, name, price } }` | new item → push with `quantity: 1`; existing → `quantity + 1` |
| `{ type: 'removed', id }`                | `quantity - 1`; at 0, remove the entry; unknown id → state unchanged |
| `{ type: 'cleared' }`                    | empty the cart                                             |
| anything else                            | throw `Error('Unknown action: ' + type)`                   |

`selectTotals(state)` → `{ count, total }`, where `count` is the sum of quantities and `total` is
the sum of `price * quantity`.

Provider and hooks. Use **two** contexts:

- `CartStateContext` holds the state
- `CartDispatchContext` holds `dispatch`
- `CartProvider({ children })` runs `useReducer` and renders both providers
- `useCart()` returns the state; `useCartDispatch()` returns dispatch. Both throw
  `Error('... must be used within a CartProvider')` outside the provider (the message must
  include `within a CartProvider`).

Why two contexts? `dispatch` from `useReducer` keeps the same identity forever. A component that
only dispatches, like an "Add" button, never needs to re-render when the cart changes, but it
will if it reads a context whose value changes. One test renders `ProductRow` under **only**
`CartDispatchContext.Provider` with a mock `dispatch`, so `ProductRow` must not read cart state.

Experiment: put a `console.log('render', item.name)` in `ProductRow`, then make it call
`useCart()` as well, and watch what happens when you click "Add".

## Part B: `CartWidgets.jsx`

- `ProductRow({ item })` shows `item.name`, plus buttons `aria-label={`Add ${name}`}` and
  `aria-label={`Remove ${name}`}`. **Use only `useCartDispatch`.**
- `CartSummary` shows **`Items: {count}`** and **`Total: ₹{total}`**.
- `ClearCartButton` is a button **"Clear cart"**.

## Bonus
- Add an `'updatedQuantity'` action `{ id, quantity }` and a number input in a cart row.
- Wrap `ProductRow` in `memo`. Does it matter here? (Think about where the `item` prop comes
  from.)
- Compare with `src/utils/cartSlice.js`. What would moving this cart to Redux give you that
  context does not? (Hint: selector-level subscriptions and devtools.)

# 01 · useReducer — a todo list

**Goal:** move every state transition into one pure function and drive a component with
`useReducer`.

## Part A: `todoReducer.js`

State shape:

```js
{ todos: [{ id, text, done }], filter: 'all' | 'active' | 'completed' }
```

Implement `todoReducer(state, action)` for these actions:

| `action`                                   | effect                                                        |
|--------------------------------------------|---------------------------------------------------------------|
| `{ type: 'added', id, text }`              | append `{ id, text: text.trim(), done: false }`; **ignore** blank text |
| `{ type: 'toggled', id }`                  | flip `done` on that todo                                      |
| `{ type: 'deleted', id }`                  | remove that todo                                              |
| `{ type: 'filterChanged', filter }`        | set `filter`                                                  |
| `{ type: 'clearedCompleted' }`             | remove every todo where `done` is true                        |
| anything else                              | `throw new Error('Unknown action: ' + action.type)`           |

Rules:
- **Never mutate** `state`. Return new objects and arrays (the tests freeze the state, so a
  mutation throws).
- The reducer must be **pure**. The `id` comes in on the action. Don't call `Date.now()` or
  `crypto.randomUUID()` inside the reducer. Why does that matter? (Hint: StrictMode calls
  reducers twice in development.)

Also implement two selectors, which compute derived data from state instead of storing it:
- `selectVisibleTodos(state)` returns the todos matching `state.filter`
- `selectItemsLeft(state)` returns the number of todos not yet done

## Part B: `TodoApp.jsx`

Build the UI with `useReducer(todoReducer, initialState)`:

- an `<input>` with accessible name **"New todo"** (use `<label>` or `aria-label`) and a button
  **"Add"**. Submitting adds the todo and clears the input. Use a `<form>` so Enter works too.
- each visible todo is an `<li>` that contains:
  - a checkbox whose accessible name is the todo's text (`<label><input type="checkbox"/> {text}</label>`)
  - a button with `aria-label={`Delete ${text}`}`
- filter buttons **"All"**, **"Active"**, **"Completed"**
- a button **"Clear completed"**
- the text **"1 item left"** or **"N items left"** (watch the plural, and `0 items left`)

Keep the input's text in `useState`. Not everything belongs in the reducer. Which state is
local UI state and which is app state?

## Bonus
- Pass a third `init` argument to `useReducer` to load todos from `localStorage`, and save them
  in a `useEffect`.
- Notice how much spreading the immutable updates take. RTK's `createSlice` (exercise 05) uses
  Immer so you can write `state.todos.push(...)` safely. Keep this reducer in mind for comparison.

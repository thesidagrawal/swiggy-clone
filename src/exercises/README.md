# State management warm-up exercises

Seven exercises that rebuild Context and Redux skills from the ground up. Exercises 01–06
each come with a **starter file** (stubs and `TODO`s) and a **test suite that fails until you
finish the work**. Exercise 07 is open-ended: you take what you built and use it in the real
Namaste Food app.

| #  | Folder                        | You practise                                                    |
|----|-------------------------------|-----------------------------------------------------------------|
| 01 | `01-useReducer`               | pure reducers, action objects, `useReducer`, derived state      |
| 02 | `02-useContext`               | `createContext`, providers, default values, a custom hook       |
| 03 | `03-context-plus-reducer`     | Context + `useReducer` as "Redux without Redux", split contexts |
| 04 | `04-redux-from-scratch`       | writing `createStore` / `combineReducers` yourself              |
| 05 | `05-redux-toolkit-slice`      | `createSlice`, `configureStore`, selectors, a `makeStore` setup |
| 06 | `06-useSelector-useDispatch`  | `Provider`, `useSelector`, `useDispatch` in components          |
| 07 | `07-wire-into-the-app`        | open-ended: use all of it in the real app (no tests)            |

## How to work

```bash
npx vitest src/exercises/01-useReducer        # watch one exercise while you code
npx vitest run src/exercises                  # run them all once
```

1. Read the exercise's `README.md`. It is the spec, and the tests check exactly what it says
   (button labels, text, action shapes).
2. Edit only the starter files. **Don't edit the tests.** Read them if you're stuck, since a
   test is a spec too.
3. Try to write each one without looking at the existing app code. Check against it afterwards.

`npm test` also runs these suites, so it stays red until you finish them. Use
`npx vitest run src/components src/utils` to run only the app's own tests while you're mid-way.

import { todoReducer, initialState, selectVisibleTodos, selectItemsLeft } from '../todoReducer';

// Deep-freeze state so any accidental mutation throws a TypeError
const freeze = (obj) => {
    Object.values(obj).forEach((v) => v && typeof v === 'object' && freeze(v));
    return Object.freeze(obj);
};

const reduce = (actions, start = initialState) =>
    actions.reduce((state, action) => todoReducer(freeze(state), action), start);

describe('todoReducer', () => {
    it('adds a trimmed todo with done: false', () => {
        const state = reduce([{ type: 'added', id: 1, text: '  Buy milk  ' }]);
        expect(state.todos).toEqual([{ id: 1, text: 'Buy milk', done: false }]);
    });

    it('ignores blank todos', () => {
        const state = reduce([{ type: 'added', id: 1, text: '   ' }]);
        expect(state.todos).toEqual([]);
    });

    it('toggles a todo without touching the others', () => {
        const state = reduce([
            { type: 'added', id: 1, text: 'a' },
            { type: 'added', id: 2, text: 'b' },
            { type: 'toggled', id: 2 },
        ]);
        expect(state.todos.map((t) => t.done)).toEqual([false, true]);

        const back = todoReducer(freeze(state), { type: 'toggled', id: 2 });
        expect(back.todos[1].done).toBe(false);
    });

    it('deletes a todo', () => {
        const state = reduce([
            { type: 'added', id: 1, text: 'a' },
            { type: 'added', id: 2, text: 'b' },
            { type: 'deleted', id: 1 },
        ]);
        expect(state.todos).toEqual([{ id: 2, text: 'b', done: false }]);
    });

    it('changes the filter', () => {
        const state = reduce([{ type: 'filterChanged', filter: 'active' }]);
        expect(state.filter).toBe('active');
    });

    it('clears completed todos', () => {
        const state = reduce([
            { type: 'added', id: 1, text: 'a' },
            { type: 'added', id: 2, text: 'b' },
            { type: 'toggled', id: 1 },
            { type: 'clearedCompleted' },
        ]);
        expect(state.todos).toEqual([{ id: 2, text: 'b', done: false }]);
    });

    it('returns a new object instead of mutating', () => {
        const before = freeze({ ...initialState });
        const after = todoReducer(before, { type: 'added', id: 1, text: 'a' });
        expect(after).not.toBe(before);
        expect(before.todos).toEqual([]);
    });

    it('throws on an unknown action', () => {
        expect(() => todoReducer(initialState, { type: 'nope' })).toThrow('Unknown action: nope');
    });
});

describe('selectors', () => {
    const state = reduce([
        { type: 'added', id: 1, text: 'a' },
        { type: 'added', id: 2, text: 'b' },
        { type: 'added', id: 3, text: 'c' },
        { type: 'toggled', id: 2 },
    ]);

    it('selectVisibleTodos respects the filter', () => {
        const ids = (s) => selectVisibleTodos(s).map((t) => t.id);
        expect(ids({ ...state, filter: 'all' })).toEqual([1, 2, 3]);
        expect(ids({ ...state, filter: 'active' })).toEqual([1, 3]);
        expect(ids({ ...state, filter: 'completed' })).toEqual([2]);
    });

    it('selectItemsLeft counts todos that are not done', () => {
        expect(selectItemsLeft(state)).toBe(2);
        expect(selectItemsLeft(initialState)).toBe(0);
    });
});

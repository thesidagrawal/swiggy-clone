import { vi } from 'vitest';
import { createStore, combineReducers } from '../createStore';

const counter = (state = 0, action) => {
    switch (action.type) {
        case 'inc': return state + 1;
        case 'add': return state + action.payload;
        default: return state;
    }
};

const names = (state = [], action) =>
    action.type === 'named' ? [...state, action.payload] : state;

describe('createStore', () => {
    it('initialises state from the reducer default', () => {
        expect(createStore(counter).getState()).toBe(0);
    });

    it('lets preloadedState override the default', () => {
        expect(createStore(counter, 10).getState()).toBe(10);
    });

    it('dispatch runs the reducer and returns the action', () => {
        const store = createStore(counter);
        const action = { type: 'add', payload: 5 };
        expect(store.dispatch(action)).toBe(action);
        store.dispatch({ type: 'inc' });
        expect(store.getState()).toBe(6);
    });

    it('notifies every subscriber after the state has changed', () => {
        const store = createStore(counter);
        const seen = [];
        store.subscribe(() => seen.push(store.getState()));
        const second = vi.fn();
        store.subscribe(second);

        store.dispatch({ type: 'inc' });
        store.dispatch({ type: 'inc' });
        expect(seen).toEqual([1, 2]);
        expect(second).toHaveBeenCalledTimes(2);
    });

    it('unsubscribe stops notifications and is safe to call twice', () => {
        const store = createStore(counter);
        const listener = vi.fn();
        const other = vi.fn();
        const unsubscribe = store.subscribe(listener);
        store.subscribe(other);

        store.dispatch({ type: 'inc' });
        unsubscribe();
        unsubscribe();
        store.dispatch({ type: 'inc' });

        expect(listener).toHaveBeenCalledTimes(1);
        expect(other).toHaveBeenCalledTimes(2);
    });

    it('rejects bad actions', () => {
        const store = createStore(counter);
        expect(() => store.dispatch('inc')).toThrow('Actions must be plain objects');
        expect(() => store.dispatch(null)).toThrow('Actions must be plain objects');
        expect(() => store.dispatch({ payload: 1 })).toThrow('Actions must have a type');
    });
});

describe('combineReducers', () => {
    const root = combineReducers({ counter, names });

    it('builds initial state from every slice', () => {
        expect(createStore(root).getState()).toEqual({ counter: 0, names: [] });
    });

    it('routes each slice of state to its reducer', () => {
        const store = createStore(root);
        store.dispatch({ type: 'inc' });
        store.dispatch({ type: 'named', payload: 'Sid' });
        expect(store.getState()).toEqual({ counter: 1, names: ['Sid'] });
    });

    it('only passes a reducer its own slice', () => {
        const spy = vi.fn((state = 'x') => state);
        const r = combineReducers({ counter, spy });
        r({ counter: 3, spy: 'mine' }, { type: 'whatever' });
        expect(spy).toHaveBeenCalledWith('mine', { type: 'whatever' });
    });

    it('returns the same object when nothing changed', () => {
        const store = createStore(root);
        const before = store.getState();
        store.dispatch({ type: 'unrelated' });
        expect(store.getState()).toBe(before);

        store.dispatch({ type: 'inc' });
        const after = store.getState();
        expect(after).not.toBe(before);
        expect(after.names).toBe(before.names); // untouched slice keeps its identity
    });
});

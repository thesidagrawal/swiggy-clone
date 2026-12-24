import favouritesReducer, {
    toggleFavourite,
    clearFavourites,
    selectFavourites,
    selectFavouriteCount,
    selectIsFavourite,
} from '../favouritesSlice';
import { makeStore } from '../store';
import { addItem } from '../../../utils/cartSlice';

const pizzaHut = { id: '796289', name: 'Pizza Hut' };
const kfc = { id: '123', name: 'KFC' };

describe('favouritesSlice', () => {
    it('generates namespaced action creators', () => {
        expect(toggleFavourite(pizzaHut)).toEqual({ type: 'favourites/toggleFavourite', payload: pizzaHut });
        expect(clearFavourites().type).toBe('favourites/clearFavourites');
    });

    it('has the right initial state', () => {
        expect(favouritesReducer(undefined, { type: '@@INIT' })).toEqual({ restaurants: [] });
    });

    it('toggles favourites on and off by id', () => {
        let state = favouritesReducer(undefined, toggleFavourite(pizzaHut));
        state = favouritesReducer(state, toggleFavourite(kfc));
        expect(state.restaurants).toEqual([pizzaHut, kfc]);

        const before = state;
        state = favouritesReducer(state, toggleFavourite({ id: pizzaHut.id, name: 'renamed' }));
        expect(state.restaurants).toEqual([kfc]);
        expect(before.restaurants).toHaveLength(2); // Immer kept the old state intact
    });

    it('clears favourites', () => {
        let state = favouritesReducer(undefined, toggleFavourite(pizzaHut));
        state = favouritesReducer(state, clearFavourites());
        expect(state.restaurants).toEqual([]);
    });
});

describe('makeStore', () => {
    it('combines cart and favourites', () => {
        const state = makeStore().getState();
        expect(state).toEqual({ cart: { itemList: [] }, favourites: { restaurants: [] } });
    });

    it('creates an independent store on every call', () => {
        const a = makeStore();
        const b = makeStore();
        a.dispatch(toggleFavourite(pizzaHut));
        expect(selectFavouriteCount(a.getState())).toBe(1);
        expect(selectFavouriteCount(b.getState())).toBe(0);
    });

    it('accepts preloadedState', () => {
        const store = makeStore({ favourites: { restaurants: [kfc] } });
        expect(selectFavourites(store.getState())).toEqual([kfc]);
        expect(store.getState().cart).toEqual({ itemList: [] }); // other slices still initialise
    });

    it('still runs the existing cart slice', () => {
        const store = makeStore();
        store.dispatch(addItem({ card: { info: { id: '1', name: 'Biryani' } } }));
        expect(store.getState().cart.itemList[0].quantity).toBe(1);
    });

    it('selectors read from the root state', () => {
        const store = makeStore();
        store.dispatch(toggleFavourite(pizzaHut));
        const state = store.getState();
        expect(selectFavourites(state)).toEqual([pizzaHut]);
        expect(selectFavouriteCount(state)).toBe(1);
        expect(selectIsFavourite(state, pizzaHut.id)).toBe(true);
        expect(selectIsFavourite(state, kfc.id)).toBe(false);
    });
});

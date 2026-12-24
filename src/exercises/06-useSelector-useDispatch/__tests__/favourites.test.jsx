import { Profiler } from 'react';
import { render, screen, fireEvent, within, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { vi } from 'vitest';
import { makeStore } from '../../05-redux-toolkit-slice/store';
import { toggleFavourite } from '../../05-redux-toolkit-slice/favouritesSlice';
import { addItem } from '../../../utils/cartSlice';
import { FavouriteButton, FavouritesCount, FavouritesList, CartCount } from '../Favourites';

const pizzaHut = { id: '796289', name: 'Pizza Hut' };
const kfc = { id: '123', name: 'KFC' };
const biryani = { card: { info: { id: '1', name: 'Biryani' } } };

const renderWithStore = (ui, store = makeStore()) => {
    render(<Provider store={store}>{ui}</Provider>);
    return store;
};

describe('Favourites components', () => {
    it('FavouriteButton toggles the favourite and reflects it via aria-pressed', () => {
        const store = renderWithStore(<FavouriteButton restaurant={pizzaHut} />);
        const button = screen.getByRole('button', { name: 'Favourite Pizza Hut' });
        expect(button).toHaveAttribute('aria-pressed', 'false');

        fireEvent.click(button);
        expect(button).toHaveAttribute('aria-pressed', 'true');
        expect(store.getState().favourites.restaurants).toEqual([pizzaHut]);

        fireEvent.click(button);
        expect(button).toHaveAttribute('aria-pressed', 'false');
        expect(store.getState().favourites.restaurants).toEqual([]);
    });

    it('dispatches only { id, name }, not extra props', () => {
        const store = renderWithStore(
            <FavouriteButton restaurant={{ ...pizzaHut, avgRating: 4.2, cuisines: ['Pizzas'] }} />
        );
        fireEvent.click(screen.getByRole('button', { name: 'Favourite Pizza Hut' }));
        expect(store.getState().favourites.restaurants).toEqual([pizzaHut]);
    });

    it('components sharing a store stay in sync', () => {
        renderWithStore(
            <>
                <FavouriteButton restaurant={pizzaHut} />
                <FavouriteButton restaurant={kfc} />
                <FavouritesCount />
                <FavouritesList />
            </>
        );
        expect(screen.getByText('Favourites: 0')).toBeInTheDocument();
        expect(screen.getByText('No favourites yet')).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: 'Favourite Pizza Hut' }));
        fireEvent.click(screen.getByRole('button', { name: 'Favourite KFC' }));
        expect(screen.getByText('Favourites: 2')).toBeInTheDocument();

        const list = within(screen.getByRole('list'));
        expect(list.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['Pizza Hut', 'KFC']);

        fireEvent.click(screen.getByRole('button', { name: 'Clear favourites' }));
        expect(screen.getByText('Favourites: 0')).toBeInTheDocument();
        expect(screen.getByText('No favourites yet')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Favourite KFC' })).toHaveAttribute('aria-pressed', 'false');
    });

    it('renders from preloaded state', () => {
        renderWithStore(<FavouritesList />, makeStore({ favourites: { restaurants: [kfc] } }));
        expect(screen.getByRole('listitem')).toHaveTextContent('KFC');
    });

    it('CartCount sums quantities from the cart slice', () => {
        const store = renderWithStore(<CartCount />);
        expect(screen.getByText('Cart: 0 items')).toBeInTheDocument();
        act(() => {
            store.dispatch(addItem(biryani));
            store.dispatch(addItem(biryani));
        });
        expect(screen.getByText('Cart: 2 items')).toBeInTheDocument();
    });

    it('FavouritesCount does not re-render on unrelated (cart) actions', () => {
        const onRender = vi.fn();
        const store = renderWithStore(
            <Profiler id="count" onRender={onRender}>
                <FavouritesCount />
            </Profiler>
        );
        expect(screen.getByText('Favourites: 0')).toBeInTheDocument();
        const rendersAfterMount = onRender.mock.calls.length;

        act(() => { store.dispatch(addItem(biryani)); });
        expect(onRender).toHaveBeenCalledTimes(rendersAfterMount);

        act(() => { store.dispatch(toggleFavourite(kfc)); });
        expect(onRender.mock.calls.length).toBeGreaterThan(rendersAfterMount);
        expect(screen.getByText('Favourites: 1')).toBeInTheDocument();
    });
});

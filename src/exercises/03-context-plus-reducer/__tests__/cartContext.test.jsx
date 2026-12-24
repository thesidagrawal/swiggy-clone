import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import {
    cartReducer,
    initialCartState,
    selectTotals,
    CartProvider,
    CartDispatchContext,
    useCart,
} from '../CartContext';
import { ProductRow, CartSummary, ClearCartButton } from '../CartWidgets';

const dosa = { id: 'd', name: 'Dosa', price: 120 };
const idli = { id: 'i', name: 'Idli', price: 60 };

describe('cartReducer', () => {
    it('adds new items and increments existing ones', () => {
        let s = cartReducer(initialCartState, { type: 'added', item: dosa });
        s = cartReducer(s, { type: 'added', item: dosa });
        s = cartReducer(s, { type: 'added', item: idli });
        expect(s.items).toEqual([
            { ...dosa, quantity: 2 },
            { ...idli, quantity: 1 },
        ]);
        expect(initialCartState.items).toEqual([]); // not mutated
    });

    it('decrements, then removes at zero; ignores unknown ids', () => {
        let s = cartReducer(initialCartState, { type: 'added', item: dosa });
        s = cartReducer(s, { type: 'added', item: dosa });
        s = cartReducer(s, { type: 'removed', id: 'd' });
        expect(s.items[0].quantity).toBe(1);
        s = cartReducer(s, { type: 'removed', id: 'd' });
        expect(s.items).toEqual([]);
        expect(cartReducer(s, { type: 'removed', id: 'nope' })).toEqual(s);
    });

    it('clears and throws on unknown actions', () => {
        const s = cartReducer(initialCartState, { type: 'added', item: dosa });
        expect(cartReducer(s, { type: 'cleared' }).items).toEqual([]);
        expect(() => cartReducer(s, { type: 'bogus' })).toThrow('Unknown action: bogus');
    });

    it('selectTotals sums quantity and price * quantity', () => {
        const state = { items: [{ ...dosa, quantity: 2 }, { ...idli, quantity: 3 }] };
        expect(selectTotals(state)).toEqual({ count: 5, total: 420 });
    });
});

describe('CartProvider + widgets', () => {
    const renderCart = (extra = null) =>
        render(
            <CartProvider>
                <ProductRow item={dosa} />
                <ProductRow item={idli} />
                <CartSummary />
                <ClearCartButton />
                {extra}
            </CartProvider>
        );

    it('updates the summary as items are added and removed', () => {
        renderCart();
        expect(screen.getByText('Items: 0')).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: 'Add Dosa' }));
        fireEvent.click(screen.getByRole('button', { name: 'Add Dosa' }));
        fireEvent.click(screen.getByRole('button', { name: 'Add Idli' }));
        expect(screen.getByText('Items: 3')).toBeInTheDocument();
        expect(screen.getByText('Total: ₹300')).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: 'Remove Dosa' }));
        expect(screen.getByText('Total: ₹180')).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: 'Clear cart' }));
        expect(screen.getByText('Items: 0')).toBeInTheDocument();
        expect(screen.getByText('Total: ₹0')).toBeInTheDocument();
    });

    it('ProductRow only needs the dispatch context (split contexts)', () => {
        // No CartStateContext provider here: if ProductRow reads cart state, it throws.
        const dispatch = vi.fn();
        render(
            <CartDispatchContext.Provider value={dispatch}>
                <ProductRow item={dosa} />
            </CartDispatchContext.Provider>
        );

        fireEvent.click(screen.getByRole('button', { name: 'Add Dosa' }));
        fireEvent.click(screen.getByRole('button', { name: 'Remove Dosa' }));
        expect(dispatch.mock.calls).toEqual([
            [{ type: 'added', item: dosa }],
            [{ type: 'removed', id: 'd' }],
        ]);
    });

    it('hooks throw outside the provider', () => {
        const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
        const Bare = () => { useCart(); return null; };
        expect(() => render(<Bare />)).toThrow(/within a CartProvider/);
        expect(() => render(<ProductRow item={dosa} />)).toThrow(/within a CartProvider/);
        spy.mockRestore();
    });
});

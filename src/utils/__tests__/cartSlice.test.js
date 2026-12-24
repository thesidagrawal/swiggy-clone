import cartReducer, { addItem, removeItem, clearCart } from "../cartSlice";

const biryani = { card: { info: { id: "1", name: "Biryani" } } };
const kebab = { card: { info: { id: "2", name: "Kebab" } } };

describe('cartSlice', () => {
    it('Should add a new item with quantity 1', () => {
        const state = cartReducer(undefined, addItem(biryani));
        expect(state.itemList).toEqual([{ ...biryani, quantity: 1 }]);
    })

    it('Should increase quantity instead of adding a duplicate entry', () => {
        let state = cartReducer(undefined, addItem(biryani));
        state = cartReducer(state, addItem(biryani));
        state = cartReducer(state, addItem(kebab));

        expect(state.itemList).toHaveLength(2);
        expect(state.itemList[0].quantity).toBe(2);
        expect(state.itemList[1].quantity).toBe(1);
    })

    it('Should decrease quantity, then remove the entry at zero', () => {
        let state = cartReducer(undefined, addItem(biryani));
        state = cartReducer(state, addItem(biryani));

        state = cartReducer(state, removeItem(biryani));
        expect(state.itemList[0].quantity).toBe(1);

        state = cartReducer(state, removeItem(biryani));
        expect(state.itemList).toHaveLength(0);
    })

    it('Should ignore removing an item that is not in the cart', () => {
        const state = cartReducer({ itemList: [{ ...biryani, quantity: 1 }] }, removeItem(kebab));
        expect(state.itemList).toEqual([{ ...biryani, quantity: 1 }]);
    })

    it('Should clear the cart', () => {
        let state = cartReducer(undefined, addItem(biryani));
        state = cartReducer(state, clearCart());
        expect(state.itemList).toEqual([]);
    })
})

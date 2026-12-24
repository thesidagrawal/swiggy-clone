import { createSlice } from "@reduxjs/toolkit";

// Each entry in itemList is a Swiggy item card plus our own quantity:
// { card: { info: { id, name, price, ... } }, quantity: 2 }
const findIndexById = (itemList, food) =>
    itemList.findIndex(item => item.card.info.id === food.card.info.id);

const cartSlice = createSlice({
    name: 'cart',
    initialState:{
        itemList: [],
    },
    reducers:{
        addItem: (state, action) => {
            const index = findIndexById(state.itemList, action.payload);
            if (index === -1) {
                // First time this dish is added - store it with quantity 1
                state.itemList.push({ card: action.payload.card, quantity: 1 });
            } else {
                state.itemList[index].quantity += 1;
            }
        },
        removeItem: (state, action) => {
            const index = findIndexById(state.itemList, action.payload);
            if (index === -1) return;

            if (state.itemList[index].quantity > 1) {
                state.itemList[index].quantity -= 1;
            } else {
                // Last one - drop the entry from the cart
                state.itemList.splice(index, 1);
            }
        },
        clearCart: (state) => {
            state.itemList.length = 0;
        }
    }
});

export const {addItem, removeItem, clearCart} = cartSlice.actions;

export default cartSlice.reducer;

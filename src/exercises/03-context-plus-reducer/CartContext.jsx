import { createContext, useContext, useReducer } from 'react';

export const initialCartState = { items: [] };

// TODO: handle 'added', 'removed', 'cleared'. Throw on unknown actions.
export function cartReducer(state, action) {
    return state;
}

// TODO: { count: sum of quantities, total: sum of price * quantity }
export function selectTotals(state) {
    return { count: 0, total: 0 };
}

// TODO: create two contexts, one for state and one for dispatch
export const CartStateContext = undefined;
export const CartDispatchContext = undefined;

// TODO: useReducer + render both providers
export const CartProvider = ({ children }) => {
    return children;
};

// TODO: read the contexts; throw '... must be used within a CartProvider' when missing
export const useCart = () => initialCartState;
export const useCartDispatch = () => () => {};

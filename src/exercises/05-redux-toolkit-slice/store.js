import { configureStore } from '@reduxjs/toolkit';
import cartReducer from '../../utils/cartSlice';
import favouritesReducer from './favouritesSlice';

// TODO: return a NEW store with { cart, favourites } every time it is called
export const makeStore = (preloadedState) => {
    return undefined;
};

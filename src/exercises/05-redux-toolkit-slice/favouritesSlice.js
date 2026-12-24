import { createSlice } from '@reduxjs/toolkit';

// TODO: createSlice({ name: 'favourites', initialState: { restaurants: [] }, reducers: { ... } })
const favouritesSlice = undefined;

// TODO: export the generated action creators
export const toggleFavourite = (payload) => ({ type: 'TODO', payload });
export const clearFavourites = () => ({ type: 'TODO' });

// TODO: selectors take the ROOT state ({ cart, favourites })
export const selectFavourites = (state) => [];
export const selectFavouriteCount = (state) => 0;
export const selectIsFavourite = (state, id) => false;

// TODO: export the slice's reducer
export default (state = { restaurants: [] }) => state;

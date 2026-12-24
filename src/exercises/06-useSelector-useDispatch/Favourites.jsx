import { useDispatch, useSelector } from 'react-redux';
import {
    toggleFavourite,
    clearFavourites,
    selectFavourites,
    selectFavouriteCount,
    selectIsFavourite,
} from '../05-redux-toolkit-slice/favouritesSlice';

// TODO: aria-label={`Favourite ${name}`}, aria-pressed, dispatch toggleFavourite({ id, name })
export const FavouriteButton = ({ restaurant }) => {
    return <button>TODO</button>;
};

// TODO: "Favourites: N"
export const FavouritesCount = () => {
    return <p>TODO</p>;
};

// TODO: "No favourites yet" or <ul> of names + "Clear favourites" button
export const FavouritesList = () => {
    return <div>TODO</div>;
};

// TODO: "Cart: N items" (sum of quantities in state.cart.itemList)
export const CartCount = () => {
    return <p>TODO</p>;
};

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import ItemList from "./ItemList";
import { clearCart } from "../utils/cartSlice";

export default Cart = () => {

    const cartItems = useSelector(store => store.cart.itemList);

    const dispatch = useDispatch();

    const clearCarts = () => {
        dispatch(clearCart());
    }

    return(
        <div className="w-6/12 m-auto">
            <button className='m-4 p-2 bg-slate-400 shadow-md rounded-sm' onClick={clearCarts}>Clear cart</button>
            <ItemList props={cartItems} isAddDisabled={true}/>
        </div>
    )
}
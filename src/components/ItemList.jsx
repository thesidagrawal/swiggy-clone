import { CDN_URL } from "../utils/constants";
import UserContext from "../utils/UserContext";
import { useContext } from "react";
import { useDispatch } from 'react-redux';
import { addItem, removeItem } from '../utils/cartSlice';

const ItemList = ({props, isAddDisabled, isRemoveDisabled}) => {
    const items = props;
    const {loggedInUser} = useContext(UserContext);

    const dispatch = useDispatch();

    const addItems = (food) => {
        dispatch(addItem(food));
    }

    const removeItems = (food) => {
        dispatch(removeItem(food));
    }

    return(
        <div>
            {items.map((food, index) =>
           <div key={food.card.info.id + '-' + index} className="border-b-2 border-gray-300 p-2 m-2 flex justify-between items-start">
           <div className="flex-1">
               <div>
                   <span className="font-bold text-lg">{food.card.info.name}</span><br/>
                   <span className="font-semibold text-sm">{(food.card.info.price ?? food.card.info.defaultPrice) != null ? '₹ ' + ((food.card.info.price ?? food.card.info.defaultPrice) / 100).toFixed(2) : ''}</span>
               </div>
               <p className="mt-2 text-sm">{food.card.info.description}</p>
           </div>
           <div className="relative shrink-0 p-2">
               <img src={CDN_URL + food.card.info.imageId} className="w-24 h-24 object-cover rounded-md" alt={food.card.info.name}/>
               <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center bg-white text-black rounded-lg shadow-lg text-sm">
                   {!isRemoveDisabled ? <button className="bg-red-200 px-2 py-1 rounded-l-lg" onClick={() => removeItems(food)}>
                       -
                   </button> : ''}
                   {/* Only cart entries have a quantity */}
                   {food.quantity != null ? <span className="px-3 font-semibold">{food.quantity}</span> : ''}
                   {!isAddDisabled ? <button className={"bg-yellow-200 px-2 py-1 " + (isRemoveDisabled ? "rounded-lg" : "rounded-r-lg")} onClick={() => addItems(food)}>
                       {isRemoveDisabled ? 'Add +' : '+'}
                   </button> : ''}
               </div>
           </div>
       </div>
       
        )}
        </div>
    )
}

export default ItemList;
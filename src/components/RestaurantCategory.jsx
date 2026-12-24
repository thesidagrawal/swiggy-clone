import ItemList from "./ItemList";
import {useState} from "react";

const RestaurantCategory = ({props, showItems, setVisIndex, hideItemList}) => {
    const {title, itemCards} = props.card.card;
    
    const handleClick = () => {
        showItems ? hideItemList() : setVisIndex();
    }
    return(
        <div className="bg-gray-50 shadow-lg p-4 w-6/12 mx-auto my-4">
            <div className="flex justify-between cursor-pointer" onClick={handleClick}>
            <span className="text-lg font-semibold">{title} ({itemCards.length})</span>
            <span>{showItems ? '⬆️' : '⬇️'}</span>
            </div>
            <div>
                {showItems ? <ItemList props={itemCards} isRemoveDisabled={true}/> : ''}
            </div>
        </div>
    )
}

export default RestaurantCategory;
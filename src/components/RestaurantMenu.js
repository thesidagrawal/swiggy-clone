import React from 'react';
import Shimmer from './Shimmer';
import {useParams} from 'react-router-dom';
import useFetchRestaurantMenu from '../utils/useFetchRestaurantMenu';
import RestaurantCategory from './RestaurantCategory';
import {useState} from 'react';

const RestaurantMenu = () => {

  const {resId} = useParams();

  const resInfo = useFetchRestaurantMenu(resId);

  const [visIndex, setVisIndex] = useState(true);

  // Check if resInfo is null or undefined before rendering
  if (!resInfo) {
    return <Shimmer />;
  }

  const { name, costForTwo, cuisines } = resInfo?.cards[2]?.card?.card?.info;

  // Check if name, costForTwo, and cuisines are defined before rendering
  if (!name || !costForTwo || !cuisines) {
    return <Shimmer />;
  }

  const {itemCards} = resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[2]?.card?.card;

  const categories = resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter((c) => 
  c.card?.card?.["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory")

  return (
    <div className="bg-blue-400 min-h-screen">
      <h1 className="text-center font-bold text-4xl my-7 pt-3 text-white">{name}</h1>
      <p className="text-center font-semibold text-xl mb-2 text-white">{cuisines.join(", ")}</p>
      <p className="text-center font-semibold text-xl mb-4 text-white">Avg cost : ₹ {costForTwo/100}</p>
      <ul>
        {categories.map((category, index) => (
          <RestaurantCategory props={category} key={category.card.card.title} showItems={(index === visIndex)}
          setVisIndex={() => setVisIndex(index)} hideItemList={() => setVisIndex('NaN')}/>
        ))}
      </ul>
    </div>
  );
}

export default RestaurantMenu;

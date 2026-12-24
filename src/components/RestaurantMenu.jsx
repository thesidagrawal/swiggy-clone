import React from 'react';
import Shimmer from './Shimmer';
import {useParams} from 'react-router';
import useFetchRestaurantMenu from '../utils/useFetchRestaurantMenu';
import RestaurantCategory from './RestaurantCategory';
import {useState} from 'react';

const RestaurantMenu = () => {

  const {resId} = useParams();

  const resInfo = useFetchRestaurantMenu(resId);

  const [visIndex, setVisIndex] = useState(null);

  // Check if resInfo is null or undefined before rendering
  if (!resInfo) {
    return <Shimmer />;
  }

  const info = resInfo.cards?.find(
    (c) => c.card?.card?.["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.Restaurant"
  )?.card?.card?.info;

  // Check if name, costForTwo, and cuisines are defined before rendering
  if (!info?.name || !info?.costForTwo || !info?.cuisines) {
    return <Shimmer />;
  }

  const { name, costForTwo, cuisines } = info;

  const menuCards = resInfo.cards.find((c) => c.groupedCard)?.groupedCard?.cardGroupMap?.REGULAR?.cards || [];

  // Normal categories hold itemCards directly; nested categories (e.g. "Main Course")
  // hold sub-categories, so merge their items into a single list.
  const categories = menuCards
    .map((c) => c.card?.card)
    .filter((c) => c?.["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory" ||
      c?.["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.NestedItemCategory")
    .map((c) => ({
      card: {
        card: {
          title: c.title,
          itemCards: c.itemCards || c.categories?.flatMap((sub) => sub.itemCards || []) || [],
        },
      },
    }))
    .filter((c) => c.card.card.itemCards.length > 0);

  return (
    <div className="bg-blue-400 min-h-screen">
      <h1 className="text-center font-bold text-4xl my-7 pt-3 text-white">{name}</h1>
      <p className="text-center font-semibold text-xl mb-2 text-white">{cuisines.join(", ")}</p>
      <p className="text-center font-semibold text-xl mb-4 text-white">Avg cost : ₹ {costForTwo/100}</p>
      <ul>
        {categories.map((category, index) => (
          <RestaurantCategory props={category} key={category.card.card.title} showItems={(index === visIndex)}
          setVisIndex={() => setVisIndex(index)} hideItemList={() => setVisIndex(null)}/>
        ))}
      </ul>
    </div>
  );
}

export default RestaurantMenu;

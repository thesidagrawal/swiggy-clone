import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router';
import RestaurantCard, {withPromotedLabel} from './RestaurantCard';
import Shimmer from './Shimmer';
import useOnlineStatus from '../utils/useOnlineStatus';
import useFetchBody from '../utils/useFetchBody';
import UserContext from '../utils/UserContext';

const Body = () => {
    const [listFull, setListFull] = useState([]);
    const [searchText, setSearchText] = useState("");
    const [updateText, setUpdateText] = useState("");
    const [filteredRestaurants, setFilteredRestaurants] = useState([]);
    const json = useFetchBody();
    const onlineStatus = useOnlineStatus();
    const RestaurantCardPromoted = withPromotedLabel(RestaurantCard);
    const {loggedInUser, setUsername} = useContext(UserContext);

    useEffect(() => {
        if (json && json.data && json.data.cards) {
            // Swiggy reorders its widgets often, so don't rely on a fixed card index.
            // Collect restaurants from every grid widget and de-duplicate by id.
            const allRestaurants = json.data.cards.flatMap(
                (c) => c.card?.card?.gridElements?.infoWithStyle?.restaurants || []
            );
            const restaurants = [...new Map(allRestaurants.map((res) => [res.info.id, res])).values()];
            setListFull(restaurants);
            setFilteredRestaurants(restaurants);
        }
    }, [json]);

    if(!onlineStatus){
        return(
            <h1>
                You are offline, please check your internet connection.
            </h1>
        )
    }

    // Conditional rendering
    return listFull.length === 0 ? <Shimmer /> : (
    <div className='body bg-blue-400 min-h-screen'>
        <div className='filter flex items-center justify-center'>
            <div className='p-4'>
            <input type='text' className='border-2 border-solid rounded-lg h-9 border-slate-500' value={searchText}
            onChange={(e) => {
                setSearchText(e.target.value);
            }}/>
            <button className='ml-4 bg-green-200 px-4 py-1.5 rounded-lg' onClick={() => {
                const seachedRestaurant = listFull.filter((res) => res.info.name.toLowerCase().includes(searchText.toLowerCase()));
                seachedRestaurant.length == 0 ? setUpdateText('No res found') : setFilteredRestaurants(seachedRestaurant);
            }}>Search</button>
            <label>{updateText}</label>
            </div>
            <div className='p-4'>
            <button className='mr-4 px-4 py-2 bg-slate-200 rounded-r-lg' onClick={() => {
                // Filter logic to show top rated restaurant
                // if use 'listFull' - react state variable then it stores the state of the filter
                // hence keep it intact and create a separate list for filtering
                const filteredList = listFull.filter((res) => res.info.avgRating > 4.3);
                setFilteredRestaurants(filteredList);
                console.log('see the magic on UI');
            }} >
                Top Rated Restaurants
            </button>
            <button className='px-4 py-2 bg-slate-200 rounded-r-lg' onClick={() => {
                // Filter logic to show top rated restaurant
                // if use 'listFull' - react state variable then it stores the state of the filter
                // hence keep it intact and create a separate list for filtering
                const filteredList = listFull.filter((res) => res.info.avgRating > 0);
                setFilteredRestaurants(filteredList);
                console.log('see the magic on UI');
            }} >
                Reset
            </button>
            <label htmlFor='updateUsername' className='m-4 text-white'>Enter username : </label>
            <input id='updateUsername' className='border border-blue-200' 
            value={loggedInUser ?? ''} onChange={(e) => setUsername(e.target.value)}/>
            </div>
        </div>
        <div className='flex flex-wrap justify-center'> 
            {filteredRestaurants.map(
                (restaurant) => 
                (
                    <Link key={restaurant.info.id} to={'/restaurants/' + restaurant.info.id}>

                {restaurant.info?.isOpen ? 
                <RestaurantCardPromoted resData = {restaurant} /> : 
                <RestaurantCard key={restaurant.info.id} resData = {restaurant} />
                }
                    
                </Link>
                )
                )
            }
        </div>
    </div>
    )} 

export default Body;